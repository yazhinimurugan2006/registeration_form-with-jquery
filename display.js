// Pure JavaScript version
document.addEventListener("DOMContentLoaded", function() {
    let registrations = JSON.parse(localStorage.getItem("registrations")) || [];

    let tableBody = document.getElementById("registrationTable");
    tableBody.innerHTML = ""; // Clear existing

    registrations.forEach(function(user) {
        let row = `<tr>
                        <td>${user.name}</td>
                        <td>${user.email}</td>
                        <td>${user.phone}</td>
                        <td>${user.college}</td> 
                    </tr>`;
        tableBody.innerHTML += row;
    });
});

// jQuery version (optional)
$(document).ready(function() {
    let registrations = JSON.parse(localStorage.getItem("registrations")) || [];

    $("#registrationTable").empty();

    $.each(registrations, function(index, user) {
        $("#registrationTable").append(
            `<tr>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.phone}</td>
                <td>${user.college}</td>
            </tr>`
        );
    });
});
