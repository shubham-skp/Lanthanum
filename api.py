import os
import sys
from python_aternos import Client, atwss
import asyncio
from dotenv import load_dotenv
load_dotenv()
aternos = Client.from_credentials(os.getenv("USER"), os.getenv("PASS"))
def start():
    server = aternos.list_servers()[0]
    server.start()
    return {"status": "started"}
def stop():
    server = aternos.list_servers()[0]
    server.stop()
    return {"status": "stopped"}
def restart():
    server = aternos.list_servers()[0]
    server.restart()
    return {"status": "restarted"}
def status():
    server = aternos.list_servers()[0]
    return {
        "status": server.status,
        "srv-info": info()
        }
def info():
    server = aternos.list_servers()[0]
    return server._info
def pyobject_to_json(res):
    a = 0
    b = 0
    c = 0
    d = 0
    for i in res:
        if i == "N":
            b += 1
        elif i == "'":
            a += 1
        elif i == "F":
            c += 1
        elif i == "T":
            d += 1
    res = res.replace("'", '"', a)
    res = res.replace("None", 'null', b)
    res = res.replace("False", 'false', c)
    res = res.replace("True", 'true', d)
    return res
if __name__ == "__main__":
    if sys.argv.__len__() == 2:
        if sys.argv[1] == "start":
            print(pyobject_to_json(str(start())))
            sys.stdout.flush()
        elif sys.argv[1] == "stop":
            print(pyobject_to_json(str(stop())))
            sys.stdout.flush()
        elif sys.argv[1] == "restart":
            print(pyobject_to_json(str(restart())))
            sys.stdout.flush()
        elif sys.argv[1] == "status":
            print(pyobject_to_json(str(status())))
            sys.stdout.flush()
        elif sys.argv[1] == "info":
            print(pyobject_to_json(str(info())))
            sys.stdout.flush()
        else:
            print("{\"error\": \"Invalid command\"}")
            sys.stdout.flush()
            sys.exit(1)
