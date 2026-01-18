document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault(); // formani submit qilishni to‘xtatadi

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const password = document.getElementById('password').value;
    const gender = document.querySelector('input[name="gender"]:checked')?.value || "Not selected";
    const country = document.getElementById('country').value || "Not selected";

    alert(
        `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nPassword: ${password}\nGender: ${gender}\nCountry: ${country}`
    );
});
