#!/usr/bin/env python3
"""The channel's OWN horror beds, made in code (no samples, no third-party audio -> nothing for Content ID to match).
    python3 own_sfx.py OUTDIR        writes OUTDIR/sm_dark_bed.mp3 and OUTDIR/sm_tension_bed.mp3 (deterministic, ~-18 LUFS)
They replace dark_opener (a Pixabay music track: Pixabay tracks can be registered in Content ID by their composers).
  sm_dark_bed     60 s  slow dark string pad in D minor with a soft distant bell every ~9 s. Calm dread; good for the start.
  sm_tension_bed  40 s  low pulse + rising dissonant strings, peaks at 30.0 s (put "off": -30 on the scare to land it there).
Tonal only: no hiss or noise layers (owner, 2026-12-07: background must not be noisy)."""
import sys, os, subprocess
import numpy as np

SR = 48000
rng = np.random.default_rng(7)


def hz(n):  # 'D2' -> Hz
    names = {'C': 0, 'C#': 1, 'Db': 1, 'D': 2, 'D#': 3, 'Eb': 3, 'E': 4, 'F': 5, 'F#': 6, 'Gb': 6, 'G': 7, 'G#': 8, 'Ab': 8, 'A': 9, 'A#': 10, 'Bb': 10, 'B': 11}
    return 440 * 2 ** ((names[n[:-1]] + 12 * (int(n[-1]) + 1) - 69) / 12)


def strings(f, T, amp_env, voices=5, bright=9, vib=0.0035):
    """band-limited ensemble 'strings': detuned saw voices made of harmonics with soft rolloff, slow vibrato"""
    t = np.arange(int(T * SR)) / SR; out = np.zeros((len(t), 2))
    for v in range(voices):
        det = 1 + (v - (voices - 1) / 2) * 0.0032; ph0 = rng.uniform(0, 2 * np.pi); vr = rng.uniform(4.2, 5.6)
        inst = f * det * (1 + vib * np.sin(2 * np.pi * vr * t + ph0)); phase = 2 * np.pi * np.cumsum(inst) / SR
        sig = np.zeros_like(t)
        for k in range(1, 40):
            if f * k > 5000: break
            sig += np.sin(k * phase + ph0 * k) / k * np.exp(-k / bright)
        pan = (v / max(1, voices - 1)) * 1.2 - 0.6
        out[:, 0] += sig * (1 - pan) * 0.5; out[:, 1] += sig * (1 + pan) * 0.5
    return out * amp_env(t)[:, None] / voices


def bell(f, T, at, dec=5.0, g=0.3):
    """soft distant bell/toll: inharmonic partials with exponential decay"""
    n = int(T * SR); t = np.arange(n) / SR; out = np.zeros((n, 2)); i0 = int(at * SR); tt = t[: n - i0]
    s = sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt * dec / d) for r, a, d in ((1, 1, 1), (2.76, 0.45, 1.6), (5.4, 0.22, 2.4), (0.5, 0.5, 0.7)))
    s *= np.minimum(1, tt / 0.004)
    out[i0:, 0] += s * g; out[i0:, 1] += s * g * 0.85
    return out


def reverb(x, wet=0.35):
    """cheap stereo hall: a few decaying, filtered echoes (keeps it smooth, no noise)"""
    y = x.copy()
    for d, g in ((0.043, 0.5), (0.071, 0.42), (0.113, 0.35), (0.173, 0.28), (0.257, 0.2), (0.379, 0.14), (0.53, 0.09)):
        k = int(d * SR); e = np.zeros_like(x); e[k:] = x[:-k] * g
        e[:, [0, 1]] = e[:, [1, 0]] if int(d * 1000) % 2 else e
        y += e * wet
    return y


def smooth(t, a, b):  # 0->1 between a and b
    return np.clip((t - a) / max(1e-6, b - a), 0, 1) ** 2 * (3 - 2 * np.clip((t - a) / max(1e-6, b - a), 0, 1))


def dark_bed(T=60.0):
    x = np.zeros((int(T * SR), 2))
    fade = lambda t: smooth(t, 0, 3.0) * (1 - smooth(t, T - 3, T))
    x += strings(hz('D2'), T, lambda t: 0.55 * fade(t) * (0.85 + 0.15 * np.sin(2 * np.pi * t / 11)), bright=7)
    x += strings(hz('A2'), T, lambda t: 0.28 * fade(t) * smooth(t, 4, 12), bright=6)
    x += strings(hz('F3'), T, lambda t: 0.16 * fade(t) * (0.5 + 0.5 * np.sin(2 * np.pi * t / 17 - 1.2)) * smooth(t, 8, 16), bright=5)
    # the uneasy note: a high minor second that drifts in and out
    x += strings(hz('D5'), T, lambda t: 0.035 * fade(t) * smooth(t, 14, 24) * (0.5 + 0.5 * np.sin(2 * np.pi * t / 13)), voices=3, bright=3)
    x += strings(hz('Eb5'), T, lambda t: 0.03 * fade(t) * smooth(t, 18, 28) * (0.5 + 0.5 * np.sin(2 * np.pi * t / 13 + 2)), voices=3, bright=3)
    for k, a in enumerate(np.arange(6.0, T - 4, 9.0)):
        x += bell(hz('D3') if k % 2 == 0 else hz('C#3'), T, a, dec=1.3, g=0.16)
    return reverb(x)


def tension_bed(T=40.0, peak=30.0):
    x = np.zeros((int(T * SR), 2)); t = np.arange(len(x)) / SR
    rise = lambda t: smooth(t, 0, peak) ** 1.6
    end = lambda t: 1 - smooth(t, peak + 0.15, peak + 3.5)
    x += strings(hz('D2'), T, lambda t: (0.25 + 0.35 * rise(t)) * smooth(t, 0, 2.5) * end(t), bright=8)
    x += strings(hz('G#2'), T, lambda t: 0.22 * rise(t) * end(t), bright=7)          # tritone = dread
    x += strings(hz('C#4'), T, lambda t: 0.10 * smooth(t, peak * 0.4, peak) * end(t), voices=4, bright=5, vib=0.006)
    x += strings(hz('D4'), T, lambda t: 0.09 * smooth(t, peak * 0.55, peak) * end(t), voices=4, bright=5, vib=0.006)
    # low heartbeat-like pulse that speeds up towards the peak
    tp = 0.0; i = 0
    while tp < peak - 0.3:
        for off, g in ((0, 1.0), (0.24, 0.65)):
            i0 = int((tp + off) * SR); n = int(0.3 * SR); tt = np.arange(n) / SR
            if i0 + n < len(x):
                f = 58 * np.exp(-tt * 6) + 38; s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 14) * np.minimum(1, (0.3 - tt) / 0.03) * np.minimum(1, tt / 0.003) * g * (0.25 + 0.5 * rise(tp))
                x[i0:i0 + n] += s[:, None]
        tp += max(0.42, 1.05 - 0.6 * (tp / peak)); i += 1
    x += bell(hz('D2'), T, peak, dec=0.7, g=0.5)                                       # the low toll on the peak
    return reverb(x, 0.3)


def save(x, path):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.5
    raw = path + '.f32'; open(raw, 'wb').write(x.astype(np.float32).tobytes())
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', raw, '-af', 'loudnorm=I=-18:TP=-2:LRA=11:linear=true',
                    '-ar', '48000', '-c:a', 'libmp3lame', '-b:a', '160k', path], check=True)
    os.remove(raw); print('wrote', path)


if __name__ == '__main__':
    out = sys.argv[1] if len(sys.argv) > 1 else '.'
    os.makedirs(out, exist_ok=True)
    save(dark_bed(), os.path.join(out, 'sm_dark_bed.mp3'))
    save(tension_bed(), os.path.join(out, 'sm_tension_bed.mp3'))
