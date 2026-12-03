const currentDay = new Date();
 const calendarTitle = document.querySelector("#mes-actual");

export function renderCalendario(){
    const month = currentDay.getMonth();
    const year = currentDay.getFullYear();

    const firstMonthDate = new Date(year, month,1);
    const lastMonthDate = new Date(year, month +1 ,0);

    calendarTitle = currentDay.toLocaleDateString("co-CO",{
        month: "long",
        year: "numeric"
    })

   
    calendarTitle.textContent = formatT
}