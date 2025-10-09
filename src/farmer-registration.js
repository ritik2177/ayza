//farmer registration file
    function ContactPage() {
        window.location.href = 'index.html#contactPage';
    }

document.addEventListener('DOMContentLoaded', function() {
    let currentStep = 1;
    const totalSteps = 4;
    const progressFill = document.getElementById('progressFill');
    const currentStepElement = document.getElementById('currentStep');
    const percentCompleteElement = document.getElementById('percentComplete');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const steps = {
        1: document.getElementById('step-1'),
        2: document.getElementById('step-2'),
        3: document.getElementById('step-3'),
        4: document.getElementById('step-4')
    };

    // function closePage(id){
    //     document.getElementById(id).classList.add("hidden");
    // }

    function updateUI() {
        Object.values(steps).forEach(step => {
            step.classList.add('hidden');
        });

        steps[currentStep].classList.remove('hidden');

        const progressPercent = (currentStep / totalSteps) * 100;
        progressFill.style.width = `${progressPercent}%`;
        currentStepElement.querySelector('span').textContent = currentStep;
        percentCompleteElement.querySelector('span').textContent = Math.round(progressPercent);

        prevBtn.disabled = currentStep === 1;

        if(currentStep === totalSteps){
            nextBtn.textContent = 'Submit Registration';
            nextBtn.classList.remove('bg-green-600', 'hover:bg-green-700');
            nextBtn.classList.add('bg-blue-600', 'hover:bg-green-700');
        }else{
            nextBtn.textContent = 'Next Step';
            // nextBtn.className = 'btnNext';
            nextBtn.classList.remove('bg-blue--600', 'bg-blue-700');
            nextBtn.classList.add('bg-green-600', 'hover:bg-green-700');
        }
    }

    nextBtn.addEventListener('click', function() {
        if(currentStep < totalSteps) {
            currentStep++;
            updateUI();
        }else {
            alert('Registration form submitted successfully!');
        }
    });

    prevBtn.addEventListener('click', function() {
        if(currentStep > 1){
            currentStep--;
            updateUI();
        }
    });

    //file upload krna hai idhr.....
});