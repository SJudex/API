
        let app = new Vue({
            el: '.main',
            data: {
                showBody: true,
                showBody_start: false,
                showBody_info: false,
                showResult: false,
                number: 0,
                score: {
                    'x': 0,
                    'y': 0,
                    'z': 0,
                },
                totalTest: localStorage.getItem('epiTotalTest') ? JSON.parse(localStorage.getItem('epiTotalTest')) : {
                    'melanh': 0,
                    'flegmat': 0,
                    'sangvin': 0,
                    'holerik': 0,
                },
                totalTests: localStorage.getItem('epiTotalTests') ? localStorage.getItem('epiTotalTests') : 0,
                questions: questions,
                results: results,
                resultTest: 'holerik'
            },
            methods: {
                goToMain() {
                this.showBody = true
                this.showBody_start = false
                this.showBody_info = false
                this.showResult = false
                },
                goToStart() {
                Swal.fire({
                title: "Вас ждет 57 вопросов",
                text: "Будьте честные перед собой",
                icon: "info",
                heightAuto: false,
                });
                this.score = {
                    'x': 0,
                    'y': 0,
                    'z': 0,
                }
                this.results = results
                this.number = 0
                this.showBody = false
                this.showBody_start = true
                this.showBody_info = false
                this.showResult = false
                },
                goToInfo() {
                this.showBody = false
                this.showBody_start = false
                this.showBody_info = true
                this.showResult = false
                },
                goToResult(testType) {
                if (this.totalTests == 0) {
                    Swal.fire({
                    icon: "error",
                    title: "Ошибка!",
                    text: "Сначала необходимо пройти тест",
                    heightAuto: false, 
                    });
                    this.goToMain();
                    return;
                }
                this.resultTest = testType || this.lastTestResult;
                this.showBody = false
                this.showBody_start = false
                this.showBody_info = false
                this.showResult = true
                
                },
                nextQuestions(answer) {
                    if(this.number == 56) {
                        this.number = 0
                        this.endTest()
                    } else { 
                        this.number++
                    }
                    eval(answer)
                },
                endTest() {

                    localStorage.setItem('epiTotalTests', this.totalTests)
                    if (this.score.z > 4) {
                        Swal.fire({
                        icon: "error",
                        title: "Результат не засчитан!",
                        text: "Вы были не доконца откровенны. Попробуйте снова.",
                        heightAuto: false,
                        });
                        this.goToMain();
                        return;
                    }
                    this.totalTests++
                    let determinedTest = 'holerik'; // По умолчанию, если ни одно условие не сработало
                    if (this.score.x < 13 && this.score.y > 11) { 
                        determinedTest = 'melanh';
                    } else if (this.score.x > 12 && this.score.y > 11) { 
                        determinedTest = 'holerik';
                    } else if (this.score.x > 12 && this.score.y < 12) { 
                        determinedTest = 'sangvin';
                    } else {
                        determinedTest = 'flegmat';
                    }
                    this.resultTest = determinedTest; 
                    this.totalTest = {
                    'melanh': 0,
                    'flegmat': 0,
                    'sangvin': 0,
                    'holerik': 0,
                    };
                    this.totalTest[determinedTest] = 1; // Устанавливаем только текущий тип
                    localStorage.setItem('epiTotalTest', JSON.stringify(this.totalTest))

                    this.goToResult(this.resultTest)
                }
            },
            computed: { 
                    lastTestResult() {
                    if (this.totalTests === 0 || (this.totalTest.melanh === 0 && this.totalTest.flegmat === 0 && this.totalTest.sangvin === 0 && this.totalTest.holerik === 0)) {
                    return '';
                }
                let lastTest = '';
                    if (this.totalTest.melanh === 1) lastTest = 'melanh';
                    else if (this.totalTest.flegmat === 1) lastTest = 'flegmat';
                    else if (this.totalTest.sangvin === 1) lastTest = 'sangvin';
                    else if (this.totalTest.holerik === 1) lastTest = 'holerik';
                    return lastTest;
                }
            }
        })
