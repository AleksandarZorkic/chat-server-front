import * as signalR from "@microsoft/signalr";

export function createChatConnection() {
  return new signalR.HubConnectionBuilder()
    .withUrl("http://localhost:5290/chat")
    .withAutomaticReconnect()
    .build();
}
