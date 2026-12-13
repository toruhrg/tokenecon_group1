import json, subprocess, sys
d = json.load(open('frames/stamps.json'))
t0, st = d['t0'], d['stamps']
end = t0 + 60.0
# keep the last frame at or before t0 as the opening frame
start_i = max([i for i, (_, t) in enumerate(st) if t <= t0] or [0])
st = st[start_i:]
lines = []
for i, (name, t) in enumerate(st):
    a = max(t, t0)
    if a >= end: break
    b = min(st[i + 1][1], end) if i + 1 < len(st) else end
    if b - a <= 0: continue
    lines += [f"file 'frames/{name}'", f"duration {b - a:.5f}"]
    last = name
lines.append(f"file 'frames/{last}'")
open('list.txt', 'w').write('\n'.join(lines) + '\n')
print(len(lines) // 2, 'frames used; span', st[0][1] - t0, st[-1][1] - t0)
out = sys.argv[1]
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', 'list.txt',
  '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo',
  '-vf', 'fps=30,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '18',
  '-c:a', 'aac', '-b:a', '96k', '-t', '60', '-movflags', '+faststart', out], check=True)
