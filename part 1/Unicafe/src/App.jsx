import {useState} from 'react';

const Button = (props) => {
  return (
    <button onClick={props.onClick}>{props.text}</button>
  )
}
const StatisticLine = (props) => {
  return (
    <tr> 
      <td>{props.text}</td>
      <td>{props.value}</td>
    </tr>
  )

}


const Statistics = (props) => {
  if(props.all === 0){
    return <>
    <h1>Statistics</h1>
    <p>No feedback given</p>
    </>
  }
  return (
    <>
    <h1>Statistics</h1>
    <table>
      <tbody>
    <StatisticLine text="good" value={props.good} />
    <StatisticLine text="neutral" value={props.neutral} />
    <StatisticLine text="bad" value={props.bad} />
    <StatisticLine text="all" value={props.all} />
    <StatisticLine text="average" value={props.average} />
    <StatisticLine text="positive" value={`${props.positive}%`} />
     </tbody>
    </table>
    </>
  )
}

const APP = () => {
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);
  const all = good+neutral+bad;
  const average = all>0 ? (good-bad)/all :0;
  const positive = all>0 ? (good/all)*100 :0;

  
  return (
    <>
    <h1> give feedback</h1>
    <Button text="good" onClick= {() => setGood(good+1)}/>
    <Button text="neutral" onClick= {() => setNeutral(neutral+1)}/>
    <Button text="bad" onClick= {() => setBad(bad+1)}/>
    <Statistics good={good} neutral={neutral} bad={bad} all={all} average={average} positive={positive}/>

    </>
  )
}
export default APP;