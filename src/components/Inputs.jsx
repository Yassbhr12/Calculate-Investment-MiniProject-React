import { useState } from "react"
import { Input } from "./Input"
export function Inputs({onChangeInput , inputData}){


    return(
        <section id="user-input" >

            <div  className="input-group"  >
                
                <Input onSelect={onChangeInput} newInput={inputData.initialInvestment} label=" INITIAL INVESTMENT" name="initialInvestment"/>
                <Input onSelect={onChangeInput} newInput={inputData.annualInvestment} label="ANNUAL INVESTMENT" name="annualInvestment" />
            </div>
            <div  className="input-group"  >
                <Input onSelect={onChangeInput} newInput={inputData.expectedReturn} label="EXPECTED RETURN" name="expectedReturn" />
                <Input onSelect={onChangeInput} newInput={inputData.duration} label="DURATION" name="duration" />
            </div>

        </section>
    )
}



