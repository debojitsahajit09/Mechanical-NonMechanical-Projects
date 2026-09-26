"use client";

import mqtt, { MqttClient } from "mqtt";
import { RawSensorPayload } from "@/types/sensor";

// Dedicated MQTT service layer. All MQTT wiring lives here - UI components
// never talk to the broker directly (see useMQTT / CareDataContext).

export interface MqttServiceOptions {
  url: string;
  topic: string;
  username?: string;
  password?: string;
  onMessage: (payload: RawSensorPayload) => void;
  onStatusChange: (status: "connecting" | "connected" | "disconnected" | "error") => void;
}

// Function to auto-fix MQTT URL for HTTPS/Vercel environments
function getSecureUrl(targetUrl: string): string {
  let formattedUrl = targetUrl.trim();

  // If page is loaded over HTTPS (like Vercel), force wss://
  if (typeof window !== "undefined" && window.location.protocol === "https:") {
    if (formattedUrl.startsWith("ws://")) {
      formattedUrl = formattedUrl.replace("ws://", "wss://");
    } else if (formattedUrl.startsWith("http://")) {
      formattedUrl = formattedUrl.replace("http://", "wss://");
    } else if (formattedUrl.startsWith("mqtt://")) {
      formattedUrl = formattedUrl.replace("mqtt://", "wss://");
    } else if (!formattedUrl.startsWith("wss://")) {
      formattedUrl = `wss://${formattedUrl}`;
    }
  }

  return formattedUrl;
}

export function createMqttService(opts: MqttServiceOptions): { stop: () => void } {
  let client: MqttClient | null = null;

  try {
    opts.onStatusChange("connecting");

    const secureUrl = getSecureUrl(opts.url);

    client = mqtt.connect(secureUrl, {
      username: opts.username || undefined,
      password: opts.password || undefined,
      reconnectPeriod: 3000,
      connectTimeout: 10000,
      clean: true,
      rejectUnauthorized: false, // Prevents self-signed SSL errors on cloud brokers
    });

    client.on("connect", () => {
      opts.onStatusChange("connected");
      client?.subscribe(opts.topic, { qos: 0 }, (err) => {
        if (err) opts.onStatusChange("error");
      });
    });

    client.on("reconnect", () => opts.onStatusChange("connecting"));
    client.on("close", () => opts.onStatusChange("disconnected"));
    client.on("error", (err) => {
      console.error("MQTT Connection Error:", err);
      opts.onStatusChange("error");
    });

    client.on("message", (_topic, message) => {
      try {
        const parsed = JSON.parse(message.toString());
        opts.onMessage(parsed as RawSensorPayload);
      } catch {
        // Malformed JSON on the wire - ignore this message, keep listening.
      }
    });
  } catch (err) {
    console.error("Failed to initialize MQTT:", err);
    opts.onStatusChange("error");
  }

  return {
    stop: () => {
      client?.end(true);
    },
  };
}
