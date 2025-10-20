function showDateInfo() {
    const now = new Date();
    const days = ["Неділя","Понеділок","Вівторок","Середа","Четвер","П’ятниця","Субота"];
    const endOfYear = new Date(now.getFullYear(), 11, 31);
    const daysLeft = Math.ceil((endOfYear - now) / (1000 * 60 * 60 * 24));

    document.getElementById("result").innerHTML = `
        <p>Дата: ${now.toLocaleDateString('uk-UA')}</p>
        <p>День тижня: ${days[now.getDay()]}</p>
        <p>Час: ${now.toLocaleTimeString()}</p>
        <p>До кінця року залишилось ${daysLeft} днів</p>
    `;
}

function checkBirthday() {
    const birth = new Date(document.getElementById("birthDate").value);
    if (!birth.getTime()) {
        alert("Будь ласка, виберіть дату народження!");
        return;
    }

    const now = new Date();
    let nextBirthday = new Date(now.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBirthday < now) nextBirthday.setFullYear(now.getFullYear() + 1);

    const daysLeft = Math.ceil((nextBirthday - now) / (1000 * 60 * 60 * 24));
    const age = now.getFullYear() - birth.getFullYear();

    document.getElementById("result").innerHTML += `
        <p>До дня народження залишилось: ${daysLeft} днів</p>
        <p>Вам виповниться: ${age + 1} років</p>
    `;
}
