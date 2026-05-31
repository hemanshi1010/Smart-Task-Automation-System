document.addEventListener("DOMContentLoaded", function () {

    (function () {

        //================== 1. Task Management (Constructor Function) ===============

        function Task(title, priority, status) {
            this.title = title;
            this.priority = priority;
            this.status = status;
        }

        // ============== 5. Derived Task Insights (Prototypes) ===============
        // sab tasks k liye shared function

        Task.prototype.getDetails = function () {
            return this.title + "(" + this.priority + ")";
        };

        Task.prototype.getStatusLabel = function () {
            if (this.status === "completed") return "Done";
            if (this.status === "in-progress") return "In Progress";
            return "Pending";
        };

        // ============ 2. Dynamic Task Processor (HOF) ==========

        Task.prototype.process = function (fn) {
            return fn(this);                           // apply any function to this task
        };

        // ============ 10. Flexible Task Creation (Object.create) ========

        var t1 = new Task("Task 1", "high", "pending");
        var t2 = new Task("Task 2", "low", "completed");
        var t3 = new Task("Task 3", "medium", "in-progress");

        // Alternative creation

        var t4 = Object.create(Task.prototype);
        t4.title = "Task 4";
        t4.priority = "high";
        t4.status = "pending"

        var tasks = [t1, t2, t3, t4];
        console.log(tasks);

        // ============ 2. Dynamic Task Processor (HOF) =======================
        // array k har task pe callback apply

        function processTasks(arr, callback) {
            var result = [];
            for (var i = 0; i < arr.length; i++) {
                result.push(callback(arr[i]));
            }
            return result;
        }

        // =============== 3. Automation Rules Engine (Closures) ==================

        function automationRule(priority) {
            return function (task) {
                if (priority === "high") {
                    task.status = "in-progress";
                } 
                else if (priority === "medium") {
                    task.status = "pending";
                } 
                else {
                    task.status = "completed"
                }
                return task;
            }
        }

        // ====================== 4. Task Update System (call/apply/bind) ====================

        function updateTasksStatus(newStatus) {
            this.status = newStatus;
        }

        // Applying Updates
        updateTasksStatus.call(t1, "in-progress");
        updateTasksStatus.apply(t2, ["completed"]);

        var boundUpdate = updateTasksStatus.bind(t3, "completed");
        boundUpdate();

        // ================= 6. UI Rendering (DOM Manipulation) ================

        var ul = document.getElementById("taskList");

        function render(tasks) {
            ul.innerHTML = "";

            for (var i = 0; i < tasks.length; i++) {
                var li = document.createElement("li");

                li.textContent = tasks[i].getDetails() +
                    " - Status: " + tasks[i].getStatusLabel();

                // ============== 8. Visual Status Indicators (classList) =================
                li.classList.add(tasks[i].priority);
                li.classList.add(tasks[i].status);

                ul.appendChild(li);
            }
        }

        //  ================= 7. Event-Driven Processing ====================

        document.getElementById("processbtn").addEventListener("click", function () {

            processTasks(tasks, function (task) {

                var rule = automationRule(task.priority);   
                return rule(task);

            });

            render(tasks);
        });

        // ===================== Initial Render =========================

        render(tasks);


    })();                 // IIFE -- global scope pollute nhi hota and code safe & isolated rehta h

});


// after clicking button priority will change into automationRule function but before it 
// will show output in call/apply/bind 

/*
| Assignment Section  | Covered In Code                   |
|-------------------- | --------------------------------- | 
| Task Management     | Constructor                       |
| Task Processor      | processTasks                      |
| Automation Rules    | closure (automationRule)          |
| Task Update         | call/apply/bind                   |
| Derived Insights    | prototype methods                 |
| UI Rendering        | render()                          |
| Events              | button click                      |
| Visual Indicators   | classList                         |
| Controlled Execution| IIFE + DOMContentLoaded           |
| Flexible Creation   | Object.create                     |  



IMPORTANT FLOW (Simple Understanding)
👉 Initial:
call/apply/bind se statuses update hote hain
👉 Button click ke baad:
automationRule override kar deta hai status
*/