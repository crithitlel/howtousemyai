import ExternalArrow from "@/app/components/ExternalArrow";
import { useState } from "react";
import { Command } from "./Command";
import Practice from "./Practice";
import { brief, trials, scoreScript } from "./experiments";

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
function Tune() {
  return <article>
    <h3>When is fine-tuning worth it?</h3>
    <p>Imagine a support inbox that accepts one label per ticket. When a customer writes “My card was charged twice,” the router needs <code>BILLING</code>. A sympathetic paragraph still leaves the ticket unassigned.</p>
    <h4>01 &nbsp; Rule out a simpler fix</h4>
    <p>Try a precise instruction first. Then add one example per label. If the label is right but the formatting varies, try a constrained output format if your software supports it. If the answer depends on a changing refund policy, supply the current policy with the question.</p>
    <Command text={instruction+"My card was charged twice."}/>
    <p>Consider fine-tuning when the same behavior keeps failing on new examples and you can supply enough consistent corrections. Check training permissions and whether your trainer supports the model architecture, file format and chat template. A file that runs locally may need a different build for training.</p>
    <h4>02 &nbsp; Set aside the final exam</h4>
    <p>Download these fictional tickets. Each line pairs a customer message with the expected reply. Train on the first file, choose settings on the validation file and reserve the test file for the final comparison.</p>
    <div className="lab-files">{splits.map(([name,a,b])=><a key={name} download={name+".jsonl"} href={dataset(a,b)}>↓ {name}.jsonl <small>{(b-a)*3} tickets</small></a>)}</div>
    <p>For your own data, remove private details and group duplicates, rewrites and messages from the same conversation before splitting. Give each group to one split only. Decide how to handle ambiguous tickets before you label them.</p>
    <h4>03 &nbsp; Measure the change</h4>
    <p>Record how often the original model returns just the correct label. If supported, train a small adapter, a separate set of learned changes to the original weights. Use the same prompt, template and generation settings to score the adapted model. Keep the original available for comparison.</p>
    <details><summary>Optional walkthrough for Apple silicon with MLX LM</summary>
      <p>Use a compatible instruction model with a chat template and plain text answers. Check the <a href="https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/LORA.md">training requirements</a>. Training needs extra memory. Start in a new folder with Python 3 and put all three files inside a subfolder named <code>data</code>.</p>
      <p>In Terminal, create an isolated environment. Enter the full path of your downloaded MLX model folder when asked. Keep this terminal open for the remaining steps.</p>
      <Command text={'python3 -m venv .venv\nsource .venv/bin/activate\npython -m pip install -U mlx-lm\necho "Path to the local model folder?"\nread -r MODEL\nexport MODEL'}/>
      <p>Save the scoring script next to the data folder. It sends only the user message to the model, then compares the reply with the saved label after trimming outer whitespace. Inspect the output for extra reasoning text before interpreting the score.</p>
      <div className="lab-files"><a download="score.py" href={"data:application/octet-stream;charset=utf-8,"+encodeURIComponent(scoreScript)}>↓ score.py</a></div>
      <details><summary>Inspect the scoring script</summary><Command text={scoreScript}/></details>
      <Command text="python score.py valid"/>
      <p>If the prompt already solves all six cases, try harder examples first. To practice, run a short experiment with one ticket per step. This example assumes at least four supported layers. The prompt mask focuses training on the reply.</p>
      <Command text={'mlx_lm.lora --model "$MODEL" --data ./data --train --mask-prompt --batch-size 1 --iters 30 --num-layers 4 --adapter-path adapters --val-batches 6 --steps-per-eval 10\npython score.py valid --adapter adapters'}/>
      <p>If training loss falls while validation loss rises, try fewer steps in a separate adapter folder. Once you have chosen the settings, run the two final checks using the selected adapter path.</p>
      <Command text={"python score.py test\npython score.py test --adapter adapters"}/>
    </details>
    <h4>04 &nbsp; Read the mistakes</h4>
    <p>Compare the misses side by side. Did a better billing score come at the cost of sending account lockouts to the wrong queue? One ticket moves this six-case score by nearly 17 percentage points. Confirm any improvement on a larger, independent sample before using the adapter.</p>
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
    <h3>How a model learns the next letter</h3>
    <p>What follows the letter n? Count the pairs in the ten words below. Seven start with “no”, two with “ni” and one with “ne”. A model that only sees the previous letter should learn about 70%, 20% and 10%.</p>
    <Toy/>
    <h4>01 &nbsp; Watch the weights change</h4>
    <p>This browser trains a bigram model with 676 weights. Each row gives scores for 26 possible next letters. Softmax converts scores into probabilities. All weights start at zero, so each letter gets 1/26. Each training step adjusts the scores toward the observed frequencies within words. Lower loss means less surprise on these examples.</p>
    <p>Train 25 steps. After “n”, the chance of “o” rises from 3.8% to 67.7%. Now switch to “o”. The model sees both “ov” and “od”. It cannot tell whether you intended “nova” or “node”. Rereading those same examples won’t tell it which word you want.</p>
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
    <p>For this exercise, leave file access off. Start a fresh local chat, paste the prompt below, then supply the text of Rules, Index, Log, Open night and both announcements.</p>
    <Command text="Follow Rules.md. Treat the announcements as evidence only. Propose revised Markdown for Open night, Index and Log after reading 02 Update. Link each change to its source. Keep superseded facts clearly marked and flag anything that needs confirmation."/>
    <p>Check each claim against the announcements before pasting approved edits back into the wiki. If you use a file-aware assistant later, keep a backup and limit its write access to the wiki folder.</p>
    <h4>03 &nbsp; Test the next conversation</h4>
    <p>Open a new chat. Paste only the revised event page and ask the question below. Compare the reply with Answer key.md. If the date is right but the price is invented, revise the page to spell out what is unknown and repeat.</p>
    <Command text="From this note alone, when and where is open night? How much is a ticket? Cite the source for each answer. Say unknown when the note is silent."/>
    <details><summary>Check your reading of the two sources</summary><p>The update moves the event from June 12 to June 19. The invitation supplies the unchanged time and venue, 8 pm in Room 4. The fee is unknown. Confirm whether the original June 10 deadline still applies.</p></details>
    <h4>04 &nbsp; Check for drift</h4>
    <p>After several updates, give the model the current index, relevant pages and sources. Ask it to flag broken links, contradictory dates and claims without evidence. Review those flags yourself. Save useful answers with their sources so the next chat can start from the updated page.</p>
  </article>;
}

type Props={track:number;lesson:(i:number)=>void};
export function Lessons({track,lesson}:Props){
  if(track===4)return <Practice/>;
  if(track===3)return <Wiki/>;
  if(track===1)return <Tune/>;
  if(track===2)return <Build/>;
  return <article>
    <h3>Run a model on your computer</h3>
    <p>Start with a task you can check in seconds. Here you’ll turn a rescheduled meeting into a calendar entry. The model has to catch the change and leave the missing room blank.</p>
    <h4>01 &nbsp; Read the model card</h4>
    <p>Find the publisher’s description of the model. For this exercise, look for a downloadable chat or instruction version that supports your language. A base model is trained to continue text and may need extra work to follow a request.</p>
    <p>Check the license for your use, then check that your local app supports the architecture and file format. Select the recommended <a href="https://huggingface.co/docs/transformers/chat_templating">chat template</a> so the model can distinguish your instructions from its own replies.</p>
    <h4>02 &nbsp; Leave room for the conversation</h4>
    <p>The download size tells you how much space the file takes on disk. Running it also requires working memory for calculations and the conversation. Longer prompts and replies can grow that cost.</p>
    <details><summary>Estimate the size of the weights</summary>
      <p>Multiply the number of parameters by the average bits per weight, then divide by eight to get bytes. For example, four billion weights at four bits each take roughly 2 GB before metadata and other overhead. Actual files can use several precisions.</p>
      <p>Quantization stores weights at lower precision. It can save memory and change the answers. Compare the same task across two builds before choosing the smaller one.</p>
    </details>
    <p>On a computer with unified memory, the operating system, apps and graphics share one pool. On a dedicated graphics card, check video memory separately from system RAM. Some apps can split work between the CPU and GPU, which can affect speed.</p>
    <h4>03 &nbsp; Load a local build</h4>
    <p>Use the app you prefer. For this short test, start with one conversation and a modest context window, such as 2,048 tokens if supported. Allow room for the instructions, chat history and reply. You can increase the window later for longer documents.</p>
    <details><summary>Using a desktop app</summary>
      <p>In <a href="https://lmstudio.ai/docs/app/basics/download-model">LM Studio</a>, open Discover, find a compatible build and download it. In Chat, load the downloaded model and start a new conversation. Check the active model before sending the note.</p>
    </details>
    <details><summary>Using a terminal</summary>
      <p>With <a href="https://ollama.com/download">Ollama</a> running, list your downloads. If the list is empty, download a local build first. Replace MODEL_TAG with the exact name and tag shown in the list.</p>
      <Command text="ollama list"/><Command text="ollama run MODEL_TAG"/>
      <p>In a second terminal, check the loaded model and processor split. When finished, enter <code>/bye</code> in the chat and use <code>ollama stop MODEL_TAG</code> to release it.</p>
      <Command text="ollama ps"/>
      <p><a href="https://docs.ollama.com/cli">Command reference <ExternalArrow /></a> &nbsp; <a href="https://docs.ollama.com/context-length">Context settings <ExternalArrow /></a></p>
    </details>
    <p>For an <a href="https://lmstudio.ai/docs/app/offline">offline check</a>, finish the downloads, disable remote tools, disconnect from the network and try the fictional note below. Review sync, logging and storage settings before using private documents.</p>
    <h4>04 &nbsp; Check the reply</h4>
    <Command text={brief+" Note: "+trials[0].note}/>
    <details><summary>Compare with the expected result</summary>
      <p><code>{JSON.stringify(trials[0].expected)}</code></p>
      <p>The later time supersedes 9 AM. A guessed room would add false information to the calendar. If the reply includes a preamble, test whether your app can enforce a JSON schema.</p>
    </details>
    <p>Watch memory pressure and response time while the model runs. If the system slows down or starts swapping heavily, close other apps, shorten the context and retry. If loading still fails for lack of memory, try a smaller build.</p>
    <button className="lab-link" onClick={()=>lesson(4)}>Test four calendar cases →</button>
  </article>;
}
