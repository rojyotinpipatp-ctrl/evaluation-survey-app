document.addEventListener('DOMContentLoaded', () => {
    const addEvaluatorBtn = document.getElementById('addEvaluatorBtn');
    const evaluatorsList = document.getElementById('evaluatorsList');
    const evaluationForm = document.getElementById('evaluationForm');
    let evaluatorCount = 1;

    addEvaluatorBtn.addEventListener('click', () => {
        if (evaluatorCount < 10) {
            evaluatorCount++;
            const newEvaluatorItem = document.createElement('div');
            newEvaluatorItem.classList.add('evaluator-item');
            newEvaluatorItem.innerHTML = `
                <label for="evaluator${evaluatorCount}">ชื่อ - นามสกุล ผู้ประเมิน ${evaluatorCount}:</label>
                <input type="text" name="evaluator" required>
            `;
            evaluatorsList.appendChild(newEvaluatorItem);
        } else {
            alert('คุณสามารถเพิ่มรายชื่อได้สูงสุด 10 คนเท่านั้น');
        }
    });

    evaluationForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // รวบรวมข้อมูลทั้งหมดจากฟอร์ม
        const yourName = document.getElementById('yourName').value;
        const evaluators = Array.from(document.querySelectorAll('input[name="evaluator"]')).map(input => input.value);

        // แสดงข้อมูลใน Console (สำหรับตรวจสอบ)
        console.log('ชื่อ - นามสกุล ตนเอง:', yourName);
        console.log('รายชื่อผู้ประเมิน:', evaluators);

        // ในขั้นตอนนี้ ยังไม่มี Backend จริงจังสำหรับการบันทึก
        // ดังนั้นจะแสดงข้อความแจ้งเตือนว่าบันทึกสำเร็จ
        alert('บันทึกข้อมูลเรียบร้อยแล้ว! (ข้อมูลยังไม่ถูกจัดเก็บจริงในฐานข้อมูล)');
        
        // ถ้าต้องการนำข้อมูลไปใช้ต่อ ต้องเพิ่มส่วน Backend
        // เช่น ใช้ Fetch API เพื่อส่งข้อมูลไปที่ server:
        /*
        fetch('your-backend-api-url', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                yourName: yourName,
                evaluators: evaluators
            })
        }).then(response => {
            if (response.ok) {
                alert('บันทึกข้อมูลเรียบร้อยแล้ว!');
                evaluationForm.reset();
            }
        });
        */
    });
});