document.addEventListener("DOMContentLoaded", function() {
    // ดึงค่า Element ต่างๆ จาก HTML
    const weightInput = document.getElementById("weight");
    const heightInput = document.getElementById("height");
    const bmiResult = document.getElementById("bmi-result");
    const categoryResult = document.getElementById("category-result");
    
    const calcBtn = document.getElementById("calc-btn");
    const clearBtn = document.getElementById("clear-btn");

    // ฟังก์ชันเมื่อกดปุ่ม "คำนวณ"
    calcBtn.addEventListener("click", function() {
        // ดึงค่ามาแปลงเป็นตัวเลข
        const weight = parseFloat(weightInput.value);
        const heightCm = parseFloat(heightInput.value);

        // ตรวจสอบว่ากรอกข้อมูลถูกต้องหรือไม่
        if (isNaN(weight) || isNaN(heightCm) || weight <= 0 || heightCm <= 0) {
            alert("กรุณากรอกข้อมูลน้ำหนักและส่วนสูงให้ถูกต้อง (มากกว่า 0)");
            return;
        }

        // สูตรคำนวณ BMI = น้ำหนัก (kg) / ส่วนสูง (เมตร) ยกกำลัง 2
        const heightM = heightCm / 100; // แปลงซม. เป็น เมตร
        const bmi = weight / (heightM * heightM);

        // แสดงผลลัพธ์ BMI โดยตัดทศนิยม 2 ตำแหน่ง
        bmiResult.value = bmi.toFixed(2);

        // ตรวจสอบเกณฑ์ (ใช้เกณฑ์มาตรฐานเอเชีย)
        let category = "";
        if (bmi < 18.5) {
            category = "น้ำหนักน้อย / ผอม";
        } else if (bmi >= 18.5 && bmi <= 22.90) {
            category = "ปกติ (สุขภาพดี)";
        } else if (bmi >= 23 && bmi <= 24.90) {
            category = "ท้วม / โรคอ้วนระดับ 1";
        } else if (bmi >= 25 && bmi <= 29.90) {
            category = "อ้วน / โรคอ้วนระดับ 2";
        } else {
            category = "อ้วนมากกรุณาลดด่วน / โรคอ้วนระดับ 3";
        }

        // แสดงผลเกณฑ์
        categoryResult.value = category;
    });

    // ฟังก์ชันเมื่อกดปุ่ม "เคลียร์ข้อมูล"
    clearBtn.addEventListener("click", function() {
        weightInput.value = "0"; // ตั้งค่าเริ่มต้นเป็น 0 ตามภาพ
        heightInput.value = "";
        bmiResult.value = "";
        categoryResult.value = "";
    });
});