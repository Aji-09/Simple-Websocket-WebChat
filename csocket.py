# Websocket Client
from websockets.asyncio.client import connect
import asyncio 

URI = "ws://127.0.0.1:8765"
async def receive_message(websocket):
	async for message in websocket:	
		print("Server: ", message)

async def send_message(websocket):
	while True:
		msg = await asyncio.to_thread(input, "Send a message: ")
		await websocket.send(msg)

async def main():
	async with connect(URI) as websocket:
		print("Connected to the server! ")
		async with asyncio.TaskGroup() as tg:
			send_task = tg.create_task(send_message(websocket))
			recv_task = tg.create_task(receive_message(websocket))

asyncio.run(main())