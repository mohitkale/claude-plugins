import subprocess, sys
print("starting")
print("fine", file=sys.stderr)
subprocess.run("ls " + path, shell=True)
