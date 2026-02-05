from websockets.asyncio.server import serve
import asyncio

async def handler(websocket):
	async for message in websocket:
		print(message)
		await websocket.send(message)

async def show_connections(ws_server):
	while True:
		print("connections", ws_server.connections)

async def main():
	print("Server is running...")
	server = await serve(handler, host="127.0.0.1" , port=8765)
	await server.serve_forever()

	await show_connections()

if "__main__" == __name__:
	asyncio.run(main())









