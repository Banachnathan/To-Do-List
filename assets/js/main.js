class createTODO{
    constructor(){
        this.inputPlace = document.getElementById('input-place')
        this.btnSubmit = document.getElementById('submit-btn') 
        this.ul = document.getElementById('list')
        this.scoreNumber = document.getElementById('score-number')
        this.limitOfTasks = 0
        this.tasksCompleted = 0
        this.clearScoreBtn = document.getElementById('clear-score-btn')
        this.completedTasksList = []
        
    }

    


    createElementsOnList(){
    const taskText = this.inputPlace.value.trim()

    if (taskText === '') return

    if (taskText.length > 25) {
        this.inputPlace.value = ''
        this.inputPlace.placeholder = 'maximum of 15 characters'
        return
    }

    const li = document.createElement('li')
    li.textContent = taskText

    const doneBtn = document.createElement('button')
    doneBtn.classList.add('done-btn')
    doneBtn.textContent = 'Done'

    const removeBtn = document.createElement('button')
    removeBtn.classList.add('remove-btn')
    removeBtn.textContent = 'Remove'

    const divBtns = document.createElement('div')
    divBtns.classList.add('div-btns')
    divBtns.appendChild(doneBtn)
    divBtns.appendChild(removeBtn)

    li.appendChild(divBtns)

    if (this.limitOfTasks > 5) {
        this.inputPlace.placeholder = 'You have reached the task limit'
        this.inputPlace.classList.add('limit-task-placeholder')
        return
    }

    this.limitOfTasks++
    this.ul.appendChild(li)
}

    completedTasks(el){
        const task = this.doneFunc(el)
    
        if(task){
            this.completedTasksList.push(task)
            console.log(this.completedTasksList)
        }
    }

    removeFunc(el){
            if (el.classList.contains('remove-btn')){
                const li = el.closest('li')
                li.remove()
                this.limitOfTasks--
                if(this.inputPlace.classList.contains('limit-task-placeholder')){
                    this.inputPlace.classList.remove('limit-task-placeholder')
                    this.inputPlace.placeholder = 'Add task'
                }

            }
            return el
    }
    doneFunc(el){
        const li = el.closest('li')
    
        if (el.classList.contains('done-btn')){
            const taskText = li.firstChild.textContent
    
            li.remove()
            this.limitOfTasks--
    
            this.tasksCompleted++
            localStorage.setItem('score-number', this.tasksCompleted)
            this.scoreNumber.innerHTML = this.tasksCompleted * 25
    
            return taskText
        }
    }

    putFunctions(el){
        this.removeFunc(el)
        this.completedTasks(el)
        
    }

    clearScore(){
        this.tasksCompleted = 0
        this.scoreNumber.innerHTML = 0
    }





    start(){

        this.btnSubmit.addEventListener('click', () => {
            this.createElementsOnList()
            this.inputPlace.value = ''

        })

        this.clearScoreBtn.addEventListener('click', () => {
            this.clearScore()
        })

        

        document.addEventListener('click', (event) => {
            const target = event.target
        
            if(target.classList.contains('remove-btn')){
                this.removeFunc(target)
            }
        
            if(target.classList.contains('done-btn')){
                this.completedTasks(target)
            }
        })





        const savedScore = localStorage.getItem('score-number')

        if (savedScore) {
            this.tasksCompleted = Number(savedScore)
            this.scoreNumber.innerHTML = this.tasksCompleted * 25
            
        }
        
    }
}

const todo = new createTODO()
todo.start()

