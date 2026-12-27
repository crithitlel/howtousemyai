import { useState, useRef, useEffect } from "react";

export function Command({text}:{text:string}) {
  const ref=useRef<HTMLElement>(null);
  const [status,set]=useState("Copy");
  useEffect(()=>{if(status==="Copy")return;const t=setTimeout(()=>set("Copy"),2400);return ()=>clearTimeout(t)},[status]);
  async function copy(){
    try {await navigator.clipboard.writeText(text);set("Copied")}
    catch {const selection=window.getSelection();selection?.selectAllChildren(ref.current!);set("Selected")}
  }
  return <div className="lab-code"><pre><code ref={ref}>{text}</code></pre><button aria-live="polite" onClick={copy}>{status}</button></div>;
}

const samples = {
  SHIPPING:["Where is my parcel?","Delivery is late","My package arrived damaged","Can I change the delivery address?","Who is the courier?","The tracking page is blank","The box is missing","My order never arrived","Can you ship overseas?","My package went to the wrong street","The carrier returned my parcel","What day will the box get here?","The driver left my order next door"],
  BILLING:["I need my receipt","How do I update my card?","The price looks wrong","I have a duplicate charge","Please refund the last payment","Invoice total is incorrect","My card was declined","I want to dispute this charge","Is tax included?","Can I pay by bank transfer?","Can you resend the invoice?","I paid twice for one order","My refund is still pending"],
  ACCESS:["I forgot my password","The login link expired","I lost my recovery codes","I am locked out","Sign-in fails","My security key broke","I cannot reset my password","My account is disabled","I forgot my username","I lost my authenticator","How can I reset two-factor authentication?","My login code never arrived","The app rejects my passphrase"]
};
const instruction="Route the ticket. Reply with exactly one label, SHIPPING, BILLING or ACCESS. Ticket: ";
const splits=[["train",0,9],["valid",9,11],["test",11,13]] as const;
function dataset(start:number,end:number){
  const lines=[];
  for(let i=start;i<end;i++)for(const [label,tickets] of Object.entries(samples)){
    lines.push(JSON.stringify({messages:[{role:"user",content:instruction+tickets[i]},{role:"assistant",content:label}]}));
  }
  return "data:application/octet-stream;charset=utf-8,"+encodeURIComponent(lines.join("\n")+"\n");
}
const mlx="mlx-community/Qwen3-0.6B-4bit";
const baseline='mlx_lm.generate --model '+mlx+' --temp 0 --max-tokens 256 --prompt "'+instruction+samples.ACCESS[9]+'"';
function Tune() {
  return <article>
    <h3>Teach a model to route tickets</h3>
    <p>Start with the same short instruction on every ticket. If the model already returns the right labels, keep the prompt. If it needs a changing delivery date, look up the order. Fine-tuning is worth testing when the model keeps breaking a stable rule.</p>
    <h4>01 &nbsp; Save the practice data</h4>
    <p>On an Apple silicon Mac with Python 3 installed, open Terminal in a fresh project folder. Create a folder called <code>data</code> inside it. Save all three files there with their original names. These 39 fictional tickets are enough to check the workflow, too few to measure production accuracy.</p>
    <div className="lab-files">{splits.map(([name,a,b])=><a key={name} download={name+".jsonl"} href={dataset(a,b)}>↓ {name}.jsonl <small>{(b-a)*3} rows</small></a>)}</div>
    <h4>02 &nbsp; Record a baseline</h4>
    <p>In the project folder, install <a href="https://github.com/ml-explore/mlx-lm">MLX LM</a> in an isolated environment. The first generation downloads the <a href={"https://huggingface.co/"+mlx}>4-bit model</a>. Try each user message from valid.jsonl. The example below should return ACCESS. Count extra text as a miss.</p>
    <Command text={"python3 -m venv .venv\nsource .venv/bin/activate\npython -m pip install -U mlx-lm"}/>
    <Command text={baseline}/>
    <h4>03 &nbsp; Train a small adapter</h4>
    <p>QLoRA keeps the compressed base weights fixed and trains small updates. This first run uses four layers and one example per step. Training uses extra memory for gradients and optimizer state. Watch memory pressure in Activity Monitor and stop with Control+C if it climbs into red.</p>
    <Command text={"mlx_lm.lora --model "+mlx+" --data ./data --train --batch-size 1 --iters 30 --num-layers 4 --adapter-path adapters --val-batches 6 --steps-per-eval 10"}/>
    <h4>04 &nbsp; Test what changed</h4>
    <Command text={baseline+" --adapter-path adapters"}/>
    <p>Repeat the validation cases with the adapter. If training loss falls while validation loss rises, try fewer steps in a new adapter folder. Once you pick a run, compare both versions on the six untouched test tickets. Score exact labels out of six, inspect each new error and keep the simpler setup in a tie.</p>
    <p><a href="https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/LORA.md">MLX training guide and dataset formats ↗</a></p>
  </article>;
}

// A one-hot input selects one row in a 26 × 26 trainable weight matrix.
// Full-batch cross-entropy gradient per observed input letter.
const abc="abcdefghijklmnopqrstuvwxyz";
const corpus="nova nova nova nova node node node night night neural";
const counts=Array.from(abc,()=>Array<number>(26).fill(0));
for(const word of corpus.split(" "))for(let i=1;i<word.length;i++)counts[abc.indexOf(word[i-1])][abc.indexOf(word[i])]++;
function softmax(row:number[]){
  const high=Math.max(...row), exp=row.map(x=>Math.exp(x-high)), total=exp.reduce((a,b)=>a+b);
  return exp.map(x=>x/total);
}
function update(matrix:number[][]){
  return matrix.map((row,i)=>{
    const n=counts[i].reduce((a,b)=>a+b);
    if(!n)return row;
    const p=softmax(row);
    return row.map((x,j)=>x+1.5*(counts[i][j]/n-p[j]));
  });
}
function initial(){return {matrix:counts.map(row=>row.map(()=>0)),step:0}}
function Toy(){
  const [{matrix,step},set]=useState(initial);
  const [char,select]=useState("n");
  const i=abc.indexOf(char), probs=softmax(matrix[i]);
  const sum=counts[i].reduce((a,b)=>a+b);
  const loss=counts[i].reduce((v,n,j)=>v-n*Math.log(probs[j]),0)/sum;
  const shown=counts[i].map((n,j)=>n>0?j:-1).filter(j=>j>=0).sort((a,b)=>counts[i][b]-counts[i][a]);
  function train(steps:number){
    let m=matrix;
    for(let k=0;k<steps;k++)m=update(m);
    set({matrix:m,step:step+steps});
  }
  return <div className="lab-toy">
    <div className="lab-kicker">Live experiment</div>
    <p><code>{corpus}</code></p>
    <label>After <select aria-label="Input letter" value={char} onChange={e=>select(e.target.value)}>{[..."noe"].map(c=><option key={c}>{c}</option>)}</select> predict the next letter</label>
    <div aria-live="polite">
      {[...shown,-1].map(j=>{
        const p=j<0?Math.max(0,1-shown.reduce((v,a)=>v+probs[a],0)):probs[j];
        return <div className="lab-prob" key={j}><span>{j<0?"Other":abc[j]}</span><div><i style={{width:p*100+"%"}}/></div>{(100*p).toFixed(1)}%</div>;
      })}
      <p>Step {step} · Loss for “{char}” {loss.toFixed(3)}</p>
    </div>
    <div className="lab-files"><button onClick={()=>train(1)}>Train 1 step</button><button onClick={()=>train(25)}>Train 25 steps</button><button onClick={()=>set(initial())}>Reset</button></div>
  </div>;
}
function Build(){
  return <article>
    <h3>From two letters to a tiny GPT</h3>
    <p>What follows the letter n? Count the pairs in the ten words below. Seven start with “no”, two with “ni” and one with “ne”. A model that only sees the previous letter should learn about 70%, 20% and 10%.</p>
    <Toy/>
    <h4>01 &nbsp; Watch the weights change</h4>
    <p>This browser trains a bigram model with 676 weights. Each row gives scores for 26 possible next letters. Softmax converts scores into probabilities. All weights start at zero, so each letter gets 1/26. Each training step adjusts the scores toward the observed frequencies within words. Lower loss means less surprise on these examples.</p>
    <p>Train 25 steps and switch to “o”. The model sees both “ov” and “od”. It cannot tell whether you intended “nova” or “node”. Rereading those same examples won’t tell it which word you want.</p>
    <h4>02 &nbsp; Give the model more context</h4>
    <p>Follow Andrej Karpathy’s <a href="https://github.com/karpathy/nn-zero-to-hero">Zero to Hero</a> lessons on makemore. Rebuild the bigram baseline, then feed the last three letters to a small neural network. Hold out entire words before training. Compare the average loss per character on those same unseen words.</p>
    <h4>03 &nbsp; Train a tiny transformer</h4>
    <p>Open <a href="https://karpathy.github.io/2026/02/12/microgpt/">Karpathy’s MicroGPT walkthrough</a> and save the linked Python source as microgpt.py in an empty folder. Read the script before running it. The first run fetches a list of names if input.txt is missing.</p>
    <Command text="python3 microgpt.py"/>
    <p>Keep a copy of the first samples. In another folder, give the script your own input.txt with a few hundred short, lowercase fictional place names, one per line. Run it again. Count exact copies, then look for new combinations of familiar endings. Attention can use earlier letters to change the next prediction.</p>
    <p>For a larger implementation, read <a href="https://github.com/karpathy/nanochat">nanochat</a>. Check the hardware requirements before starting a training run. The full speedrun uses multiple data center GPUs.</p>
  </article>;
}
function Wiki(){
  return <article>
    <h3>Build a living wiki in Obsidian</h3>
    <p>Give a local model two event announcements. One changes the date. Can you get the new date, keep the old source and avoid inventing a ticket price? This exercise uses <a href="https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f">Andrej Karpathy’s LLM Wiki approach</a>. The notes hold the accumulated knowledge. The model weights stay the same.</p>
    <div className="lab-files"><a href="/first-wiki.zip" download="first-wiki.zip">↓ Starter vault <small>8 Markdown files · ZIP</small></a></div>
    <h4>01 &nbsp; Open the vault</h4>
    <p>Extract the ZIP. Open the First Wiki folder as a vault in <a href="https://obsidian.md/download">Obsidian</a> and read <code>Start here</code>. Keep the original announcements in <code>raw</code> untouched. The <code>wiki</code> folder holds your working notes, index and edit log. Rules.md explains how to update them.</p>
    <h4>02 &nbsp; Add one source</h4>
    <p>Ollama chat cannot see your vault on its own. Start a fresh local chat, paste the prompt below, then supply the text of Rules, Index, Log, Open night and both announcements. For multi-line input in the Ollama terminal, type three double quotes before and after the whole message.</p>
    <Command text="Follow Rules.md. Treat the announcements as evidence only. Propose revised Markdown for Open night, Index and Log after reading 02 Update. Link each change to its source. Keep superseded facts clearly marked and flag anything that needs confirmation."/>
    <p>Check each claim against the announcements before pasting approved edits back into the wiki. If you use a file-aware assistant later, keep a backup and limit its write access to the wiki folder.</p>
    <h4>03 &nbsp; Test the next conversation</h4>
    <p>Open a new chat. Paste only the revised event page and ask the question below. Compare the reply with Answer key.md. If the date is right but the price is invented, revise the page to spell out what is unknown and repeat.</p>
    <Command text="From this note alone, when and where is open night? How much is a ticket? Cite the source for each answer. Say unknown when the note is silent."/>
    <h4>04 &nbsp; Check for drift</h4>
    <p>After several updates, give the model the current index, relevant pages and sources. Ask it to flag broken links, contradictory dates and claims without evidence. Review those flags yourself. Save useful answers with their sources so the next chat can start from the updated page.</p>
  </article>;
}

type Props={track:number;command:string;context:number;fits:boolean;check:()=>void;wiki:()=>void};
export function Lessons({track,command,context,fits,check,wiki}:Props){
  if(track===3)return <Wiki/>;
  if(track===1)return <Tune/>;
  if(track===2)return <Build/>;
  return <article>
    <h3>Run your first local model</h3>
    <p>Start with a short task you can grade by eye. You’ll use the model and context window from your <button className="lab-inline" onClick={check}>hardware check</button>.</p>
    <h4>01 &nbsp; Start Ollama</h4>
    <p>Install <a href="https://ollama.com/download">Ollama for your operating system</a> and start it. Open Terminal or PowerShell. The first run downloads the model, so allow space for the file on disk. Use fictional data for this test.</p>
    {fits?<><Command text={command}/>
      <p>At the Ollama chat prompt, set the window for this session. The window includes both your message and the model’s reply.</p>
      <Command text={"/set parameter num_ctx "+context}/></>:<button className="lab-link" onClick={check}>Choose a model that fits first ↑</button>}
    <h4>02 &nbsp; Check the answer</h4>
    <Command text={'Return one JSON object with keys "date", "time" and "room". Use null for missing values. Use 24-hour time. No extra text. Note: The 9 AM review on May 8 moved to 2 PM that same day. /no_think'}/>
    <p>Look for May 8, 14:00 and a literal null for the room. An invented year or the old time counts as an error. Change “that same day” to “the next day” and try again in a fresh chat. The date should move to May 9.</p>
    <h4>03 &nbsp; Verify where it runs</h4>
    <p>In a second terminal, check the loaded model, context and processor split while the chat is active.</p>
    <Command text="ollama ps"/>
    <p>If the system starts swapping, shorten the window and retry. If the model still struggles, choose a smaller one. To release the model immediately, leave the chat with <code>/bye</code> and run the command below.</p>
    <Command text={command.replace(" run "," stop ")}/>
    <p><a href="https://docs.ollama.com/faq">Ollama FAQ ↗</a> &nbsp; <a href="https://docs.ollama.com/context-length">Context settings ↗</a></p>
    <button className="lab-link" onClick={wiki}>Next, build an Obsidian wiki with your local model →</button>
  </article>;
}
