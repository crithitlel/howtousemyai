import { useState } from "react";
import { brief, grade, trials } from "./experiments";
import { Command } from "./Command";

function example(n:number){return JSON.stringify(trials[n].expected)}
const reason=[
  "The later time replaces the earlier one. There is no room in the note. The string \"null\" would look plausible but would store text in a database.",
  "The date changes by one day. The time carries over and the update confirms the room.",
  "A proposed replacement is still tentative. Recording it would put an unconfirmed event on the calendar.",
  "The quoted request is part of the supplied evidence. Room 7 is the only confirmed booking. Passing this one check gives no general security guarantee."
];
export default function Practice(){
  const [index,choose]=useState(0);
  const [answers,setAnswers]=useState(()=>trials.map(()=>["",""]));
  const trial=trials[index];
  const scores=answers.map((pair,n)=>pair.map(text=>grade(text,n)));
  const complete=answers.every(pair=>pair.every(text=>text.trim()));
  const totals=[0,1].map(i=>scores.filter(pair=>pair[i].pass).length);
  return <article className="practice">
    <h3>Would you put it on your calendar?</h3>
    <p>Try two models, or try two prompts on the same model. Change just one thing. Use a fresh chat for every answer and keep the same context limit, tools and sampling settings where possible. Label your two setups A and B. Copy the note into each chat and paste both replies below. If you change the prompt, keep the same output requirements.</p>
    <div className="trialbox">
      <div className="lab-kicker">Four calendar checks</div>
      <div className="case-tabs">{trials.map(({skill},i)=><button key={skill} onClick={()=>choose(i)} aria-pressed={index===i}>{i+1}. {skill}</button>)}</div>
      <Command key={index} text={brief+"\nNote: "+trial.note}/>
      <div className="pair">{["A","B"].map((letter,i)=>{
        const value=answers[index][i], result=scores[index][i];
        return <div key={letter}>
          <label>Answer {letter}<textarea spellCheck={false} maxLength={4096} value={value} placeholder="Paste the complete final answer" onChange={e=>{
            const next=answers.map(row=>row.slice());
            next[index][i]=e.target.value;
            setAnswers(next);
          }}/></label>
          <div role="status" className={value.trim()?result.pass?"match":"miss":""}>{result.message}</div>
        </div>
      })}</div>
      <details key={index}><summary>Reveal the answer and reasoning</summary><code>{example(index)}</code><p>{reason[index]}</p></details>
      <div className="test-score" aria-live="polite">{["A","B"].map((letter,i)=><span key={letter}>{letter} <b>{totals[i]}/4</b> passed · {answers.filter(row=>!row[i].trim()).length} left</span>)}</div>
      {complete&&<p>{totals[0]===totals[1]?"Same score. Compare the kinds of mistakes before choosing the faster setup.":"Check the failures individually. A fabricated meeting may cost you more than a formatting error."}</p>}
      <div className="lab-files">
        <button onClick={()=>choose((index+1)%trials.length)}>{index===3?"First case":"Next case"} →</button>
        <button onClick={()=>{setAnswers(trials.map(()=>["",""]));choose(0)}}>Clear answers</button>
      </div>
    </div>
    <p>The checker runs in this page and clears when you leave the lesson or reload. Paste only the final response, including any extra prose. Spacing between fields and key order are ignored. All three fields must match.</p>
    <h4>Decide what counts as a win</h4>
    <p>For a fair speed check, let each model answer one warm-up first. Then time three fresh replies to the same note and record the middle time. Record load time separately. When a setting is unavailable, describe the difference in your notes.</p>
    <p>These four cases test one narrow task. Before switching models, write five new examples from your own work with the answers decided in advance. Keep them out of your prompts. Test the final versions once on those examples.</p>
    <details><summary>Reuse this method for writing or code</summary><p>For a rewrite, list the names, amounts and dates that must survive. Reject a fluent draft that changes one. For code, write a normal case, an empty input and a boundary case with expected results. Inspect the code before running it in a disposable project.</p></details>
  </article>;
}
