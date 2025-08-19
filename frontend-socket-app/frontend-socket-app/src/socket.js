
import { io } from "socket.io-client";

let socket = null;

// 🔌 Connect to socket server
export function connectSocket(user, accessToken) {
  console.log(user , "user")
  console.log(accessToken , "accessToken")
  socket = io("http://localhost:4000", {
    query: {
      userId: user?._id,
      token: accessToken,
    },
    transports: ["websocket"],
  });

  socket.on("connect", () => {
    console.log("🟢 Socket connected:", socket.id);
  });

  socket.on("getOnlineUsers", (users) => {
    console.log("👥 Online users:", users);
  });

  socket.on("disconnect", () => {
    console.log("🔴 Socket disconnected");
  });

  socket.on("connect_error", (err) => {
  if (err.message === "Duplicate login") {
    alert("You are already logged in from another tab or device.");
  } else {
    console.error("Socket connection error:", err.message);
  }
  });


  socket.on("connect_timeout", () => {
    console.warn("⚠️ Socket connection timed out");
  });

  // 🔒 Force logout listener
  socket.on("force-logout", () => {
    console.warn("⚠️ Logged out from another device");
    alert("You’ve been logged out from another device.");
    localStorage.clear();
    window.location.href = "/";
  });

  return socket;
}

// ❌ Disconnect socket manually (use on logout)
export function disconnectSocket() {
  if (socket && socket.connected) {
    console.log("📤 Manual disconnect");
    socket.disconnect();
    socket = null;
  }
}

// 🧹 Auto-disconnect on tab close or refresh
window.addEventListener("beforeunload", () => {
  if (socket?.connected) {
    console.log("📤 Auto disconnect on tab close");
    socket.disconnect();
  }
});
