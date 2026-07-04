/* ==========================================================
                    DOM ELEMENTS
========================================================== */

const form = document.getElementById("predictionForm");

const steps = document.querySelectorAll(".step");

const nextBtns = document.querySelectorAll(".nextBtn");

const prevBtns = document.querySelectorAll(".prevBtn");

const progressBar = document.getElementById("progressBar");

const loading = document.getElementById("loading");

const resultSection = document.getElementById("resultSection");

const predictionText = document.getElementById("predictionText");

const probabilityText = document.getElementById("probabilityText");

const riskBadge = document.getElementById("riskBadge");

const recommendationList = document.getElementById("recommendationList");


/* ==========================================================
                    VARIABLES
========================================================== */

let currentStep = 0;

const totalSteps = steps.length;


/* ==========================================================
                INITIALIZE WIZARD
========================================================== */

showStep(currentStep);


/* ==========================================================
                SHOW CURRENT STEP
========================================================== */

function showStep(stepIndex){

    steps.forEach((step)=>{

        step.classList.remove("active");

    });

    steps[stepIndex].classList.add("active");

    updateProgress();

}


/* ==========================================================
                UPDATE PROGRESS BAR
========================================================== */

function updateProgress(){

    const percentage =
        ((currentStep + 1) / totalSteps) * 100;

    progressBar.style.width = percentage + "%";

}


/* ==========================================================
                NEXT BUTTON
========================================================== */

nextBtns.forEach((button)=>{

    button.addEventListener("click",()=>{

        if(validateStep(currentStep)){

            currentStep++;

            showStep(currentStep);

            window.scrollTo({

                top:document.getElementById("predict").offsetTop-70,

                behavior:"smooth"

            });

        }

    });

});


/* ==========================================================
                PREVIOUS BUTTON
========================================================== */

prevBtns.forEach((button)=>{

    button.addEventListener("click",()=>{

        currentStep--;

        showStep(currentStep);

        window.scrollTo({

            top:document.getElementById("predict").offsetTop-70,

            behavior:"smooth"

        });

    });

});


/* ==========================================================
                STEP VALIDATION
========================================================== */

function validateStep(step){

    const currentInputs =
        steps[step].querySelectorAll(

            "input, select"

        );

    let valid = true;

    currentInputs.forEach((input)=>{

        if(input.hasAttribute("required")){

            if(input.value.trim()===""){

                input.classList.add("is-invalid");

                valid = false;

            }else{

                input.classList.remove("is-invalid");

                input.classList.add("is-valid");

            }

        }

    });

    return valid;

}


/* ==========================================================
        REMOVE INVALID STYLE ON INPUT
========================================================== */

document

.querySelectorAll("input, select")

.forEach((input)=>{

    input.addEventListener("input",()=>{

        input.classList.remove("is-invalid");

    });

});


/* ==========================================================
        HELPER FUNCTIONS
========================================================== */

function showLoading(){

    loading.style.display="block";

    resultSection.style.display="none";

}


function hideLoading(){

    loading.style.display="none";

}


function showResult(){

    resultSection.style.display="block";

    resultSection.scrollIntoView({

        behavior:"smooth"

    });

}
/* ==========================================================
                FORM SUBMIT
========================================================== */

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    // Validate last step
    if (!validateStep(currentStep)) {
        return;
    }

    // Show loading animation
    showLoading();

    // Hide previous result
    resultSection.style.display = "none";

    // Disable submit button
    const submitBtn = form.querySelector("button[type='submit']");

    submitBtn.disabled = true;

    submitBtn.innerHTML = `
        <span class="spinner-border spinner-border-sm me-2"></span>
        Predicting...
    `;

    try {

        // Collect form data
        const formData = new FormData(form);

        // Send request to Flask
        const response = await fetch("/predict", {

            method: "POST",

            body: formData

        });

        const data = await response.json();

        // Hide loading
        hideLoading();

        // Enable button
        submitBtn.disabled = false;

        submitBtn.innerHTML = `
            <i class="fa-solid fa-brain me-2"></i>
            Predict Credit Risk
        `;

        // Backend Error
        if (!data.success) {

            alert(data.error);

            return;

        }

        // Send data to Result UI
        updateResult(data);

    }

    catch (error) {

        hideLoading();

        submitBtn.disabled = false;

        submitBtn.innerHTML = `
            <i class="fa-solid fa-brain me-2"></i>
            Predict Credit Risk
        `;

        alert("Server Error. Please try again.");

        console.error(error);

    }

});


/* ==========================================================
            RESET FORM FUNCTION
========================================================== */

function resetPrediction(){

    form.reset();

    resultSection.style.display = "none";

    loading.style.display = "none";

    currentStep = 0;

    showStep(currentStep);

}


/* ==========================================================
        LOADING ANIMATION
========================================================== */

function showLoading(){

    loading.style.display = "block";

    loading.scrollIntoView({

        behavior:"smooth"

    });

}


function hideLoading(){

    loading.style.display = "none";

}


/* ==========================================================
            FORMAT PERCENTAGE
========================================================== */

function formatPercent(value){

    return Number(value).toFixed(2)+"%";

}


/* ==========================================================
        SCROLL TO RESULT
========================================================== */

function scrollToResult(){

    resultSection.scrollIntoView({

        behavior:"smooth"

    });

}
/* ==========================================================
                UPDATE RESULT UI
========================================================== */

function updateResult(data){

    // Show result section
    resultSection.style.display = "block";

    // Prediction
    predictionText.innerHTML = data.prediction;

    // Probability
    animateGauge(data.probability);

    // Remove previous badge classes
    riskBadge.classList.remove(
        "low-risk",
        "medium-risk",
        "high-risk"
    );

    // Risk Badge
    if(data.risk === "Low Risk"){

        riskBadge.classList.add("low-risk");

        riskBadge.innerHTML="LOW RISK";

        document
        .getElementById("progressCircle")
        .style.stroke="#16a34a";
    }

    else if(data.risk === "Medium Risk"){

        riskBadge.classList.add("medium-risk");

       riskBadge.innerHTML="MEDIUM RISK";

       document
       .getElementById("progressCircle")
       .style.stroke="#f59e0b";

    }

    else{

        riskBadge.classList.add("high-risk");

       riskBadge.innerHTML="HIGH RISK";
 
       document
       .getElementById("progressCircle")
       .style.stroke="#dc2626";
    }

    // AI Recommendation
    generateRecommendations(data);

    // Scroll
    scrollToResult();

}


/* ==========================================================
        AI RECOMMENDATION ENGINE
========================================================== */

function generateRecommendations(data){

    recommendationList.innerHTML = "";

    data.reasons.forEach((reason)=>{

        const li = document.createElement("li");

        li.className = "list-group-item";

        li.innerHTML = "✅ " + reason;

        recommendationList.appendChild(li);

    });


}


/* ==========================================================
        RESET FORM AFTER PREDICTION
========================================================== */

const resetButton = document.createElement("button");

resetButton.className =
"btn btn-outline-primary mt-4";

resetButton.innerHTML =

'<i class="fa-solid fa-rotate"></i> New Prediction';

resetButton.onclick = function(){

    resetPrediction();

    window.scrollTo({

        top:document.getElementById("predict").offsetTop-70,

        behavior:"smooth"

    });

};


// Add button once
if(!document.getElementById("resetPrediction")){

    resetButton.id = "resetPrediction";

    resultSection.appendChild(resetButton);

}


/* ==========================================================
        ANIMATE RESULT CARD
========================================================== */

function animateResult(){

    resultSection.style.opacity = 0;

    resultSection.style.transform = "translateY(40px)";

    setTimeout(()=>{

        resultSection.style.transition =
        "all .5s ease";

        resultSection.style.opacity = 1;

        resultSection.style.transform =
        "translateY(0px)";

    },100);

}


/* ==========================================================
        ENHANCED RESULT
========================================================== */

const originalUpdate = updateResult;

updateResult = function(data){

    originalUpdate(data);

    animateResult();

}
/* ===========================================
        GAUGE ANIMATION
=========================================== */

function animateGauge(value){

const circle =
document.getElementById("progressCircle");

const radius = 90;

const circumference =

2*Math.PI*radius;

const offset =

circumference -

(value/100)*circumference;

circle.style.strokeDashoffset = offset;

probabilityText.innerHTML =

value.toFixed(2)+"%";

}


/* ==========================================================
            CONSOLE
========================================================== */

console.log(
"%cCreditAI Loaded Successfully",
"color:green;font-size:18px;font-weight:bold;"
);

console.log(
"AI Credit Scoring System Ready..."
);
