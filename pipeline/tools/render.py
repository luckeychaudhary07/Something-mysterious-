import asyncio, base64, subprocess, time, sys, json, re
from playwright.async_api import async_playwright
page=sys.argv[1]; out=sys.argv[2]; FPS=30
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width':900,'height':1500})
        await pg.goto('file://'+page); await pg.wait_for_function('window.__ready===true', timeout=90000)
        print('samples', await pg.evaluate('Object.keys(SAMPLES.BUF||{})'), flush=True)
        wav = await pg.evaluate('''async()=>{const r=await SFX.render(window.scoreSound, window.DURATION, 48000, {voiceover:true});
          const n=r.frames, buf=new ArrayBuffer(44+n*4), v=new DataView(buf); const w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
          w(0,'RIFF');v.setUint32(4,36+n*4,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,2,true);v.setUint32(24,48000,true);v.setUint32(28,192000,true);v.setUint16(32,4,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*4,true);
          for(let i=0;i<n*2;i++){const s=Math.max(-1,Math.min(1,r.inter[i]));v.setInt16(44+i*2,s*32767,true)}
          let bin='';const u=new Uint8Array(buf);for(let i=0;i<u.length;i+=32768)bin+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return [btoa(bin), r.peak]}''')
        open(out+'/sfx.wav','wb').write(base64.b64decode(wav[0])); print('sfx peak', wav[1], flush=True)
        D = await pg.evaluate('window.DURATION'); N = int(round(D*FPS))
        ff = subprocess.Popen(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',out+'/video.mp4'], stdin=subprocess.PIPE)
        t0=time.time()
        for i in range(N):
            d = await pg.evaluate('t=>{window.seek(t);return document.getElementById("stage").toDataURL("image/jpeg",0.93)}', i/FPS)
            ff.stdin.write(base64.b64decode(d.split(',')[1]))
            if i%150==0: print(i, N, round(time.time()-t0), flush=True)
        ff.stdin.close(); ff.wait(); print('frames done', round(time.time()-t0), flush=True)
        await b.close()
    # mix two-pass loudnorm
    F="[1:a]aresample=48000,aformat=channel_layouts=stereo[vo];[2:a]volume=0.7[fx];[vo][fx]amix=inputs=2:normalize=0"
    r=subprocess.run(['ffmpeg','-hide_banner','-i',out+'/video.mp4','-i',out+'/vo.mp3','-i',out+'/sfx.wav','-filter_complex',F+',loudnorm=I=-14:TP=-1.5:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
    j=json.loads(r[r.rfind('{'):r.rfind('}')+1])
    ln=f"loudnorm=I=-14:TP=-1.5:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true"
    subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',out+'/video.mp4','-i',out+'/vo.mp3','-i',out+'/sfx.wav','-filter_complex',F+','+ln+'[a]','-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart','-shortest',out+'/final.mp4'],check=True)
    print('MIXED', out+'/final.mp4', flush=True)
asyncio.run(main())
