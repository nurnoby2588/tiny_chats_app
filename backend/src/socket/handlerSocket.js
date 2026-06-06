export const socketHandler = (io, socket) => {
  socket.on("newMessage", (data) => {
    console.log("New message received: ", data);
    io.emit("newMessage", data);
  });
};
