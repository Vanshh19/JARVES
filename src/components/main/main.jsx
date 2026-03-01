import React from 'react'
import './main.css'
import { useContext } from 'react'
import {assets} from "../../assets/assets"
import {context} from "../../context/context"

const main = () => {
    const {onSent,recentPrompt,showResult,loading,resultData,setInput,input} = useContext(context);



  return (
    <div className='main'>
        <div className="nav">
            <p>JARVES</p>
            <img src={assets.user_icon} alt="" />
        </div>
        <div className="main-container">
            {!showResult
            ?<>
            <div className="greet">
                <p><span>Hello ,Vansh</span></p>
                <p>How can I help you today?</p>
            </div>
            <div className="cards">
                <div className="card">
                    <p>What is today's weather ?</p>
                    <img src={assets.compass_icon} alt="" />
                </div>
                <div className="card">
                    <p>What are the new inventions.</p>
                    <img src={assets.bulb_icon} alt="" />
                </div>
                <div className="card">
                    <p>Suggest me a good movie</p>
                    <img src={assets.message_icon} alt="" />
                </div>
                <div className="card">
                    <p>When was computer invented ?</p>
                    <img src={assets.code_icon} alt="" />
                </div>
            </div>
            </>
            :<div className="result">
                <div className="result-tittle">
                    <img src={assets.user_icon} alt="" />
                    <p>{recentPrompt}</p>
                </div>
                <div className="result-data">
                    <img src={assets.gemini_icon} alt="" />
                    {loading
                    ?<div className='loader'>
                        <hr />
                        <hr />
                        <hr />

                    </div>
                    :<p dangerouslySetInnerHTML={{__html:resultData}}></p>
                    }
                    
                </div>
            </div>

            }    
            
            <div className="main-bottom">
                <div className="search-box">
                    <input onChange={(e) => setInput(e.target.value)} value={input} type="text" placeholder='Enter a your question here'/>
                    <div>
                        <img src={assets.gallery_icon} alt="" />
                        <img src={assets.mic_icon} alt="" />
                        {input?<img onClick={() => onSent(input)} src={assets.send_icon} alt="" />:null}
                    </div>
                </div>
                <p className="bottom-info">
                    JARVES is an AI-powered assistant which can give inappropriate Suggestions.
                </p>
            </div>
        </div>

    </div>
  )
};

export default main