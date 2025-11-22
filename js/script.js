
/* js/script.js - single JS file for the project */

document.addEventListener('DOMContentLoaded', function(){
  // Say Hi functionality (welcome speech)
  const nameInput = document.getElementById('your-name');
  const sayHiBtn = document.getElementById('say-hi');
  const greeting = document.getElementById('greeting');

  sayHiBtn.addEventListener('click', function(){
    const name = nameInput.value.trim();
    if(!name){
      alert('Please enter your name first.');
      nameInput.focus();
      return;
    }
    greeting.hidden = false;
    greeting.textContent = 'Hi ' + name + '! Welcome to our website.';
    // Smooth scroll to profile section as friendly behavior
    document.querySelector('#profile').scrollIntoView({behavior:'smooth'});
  });

  // Form validation and display submitted values
  const form = document.getElementById('contact-form');
  const result = document.getElementById('result');

  form.addEventListener('submit', function(e){
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const message = form.message.value.trim();

    // simple validation
    if(!name || !email || !message){
      result.innerHTML = '<strong>Error:</strong> Please fill the required fields (Name, Email, Message).';
      result.style.borderColor = '#f5c6cb';
      return;
    }
    // validate email basic format
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRe.test(email)){
      result.innerHTML = '<strong>Error:</strong> Please enter a valid email address.';
      return;
    }

    // show submitted values (as required)
    result.innerHTML = '<strong>Submitted:</strong><br>' +
      'Name: ' + escapeHtml(name) + '<br>' +
      'Email: ' + escapeHtml(email) + '<br>' +
      'Phone: ' + escapeHtml(phone) + '<br>' +
      'Message: ' + '<pre style="white-space:pre-wrap;margin:6px 0;padding:8px;background:#fafafa;border-radius:6px;border:1px solid #eee;">' + escapeHtml(message) + '</pre>';

    // Optionally, reset the form
    // form.reset();
  });

  // small helper to avoid HTML injection in the display
  function escapeHtml(s){
    return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }
});
