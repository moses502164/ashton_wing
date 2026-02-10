const form = document.getElementById("assessmentForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const data = new FormData();

  data.append("entry.2005620554", form.name.value);
  data.append("entry.1045781291", form.age.value);
  data.append("entry.1065046570", form.gender.value);
  data.append("entry.1166974658", form.height.value);
  data.append("entry.1672493987", form.weight.value);

  data.append(
    "entry.1045874236",
    form.occupation.value === "Other"
      ? form.occupation_other.value
      : form.occupation.value
  );

  data.append("entry.1840917923", form.goal.value);
  data.append("entry.1809668817", form.steps.value);
  data.append("entry.1584196461", form.gym_frequency.value);
  data.append("entry.32618830", form.injury.value);
  data.append("entry.1439466582_sentinel", form.medical.value);
  data.append("entry.2100612412_sentinel", form.whatsapp.value);
  data.append("entry.1922790870_sentinel", form.diet.value);
  data.append("entry.1257654576_sentinel", form.budget.value);
  data.append("entry.1153017509_sentinel", form.training_place.value);

  fetch(
    "https://docs.google.com/forms/d/e/1FAIpQLSfcuhprjuhszeTTM7Rq5SpwxTHSSNyUn5Sc5sVOLV8L5tNa0w/formResponse",
    {
      method: "POST",
      mode: "no-cors",
      body: data,
    }
  ).then(() => {
    const phone = "919080984963";
    const message = encodeURIComponent(
      "Hi Ashton Wing Team, I have submitted my fitness assessment form. Looking forward to the next steps!"
    );
    window.location.href = `https://wa.me/${phone}?text=${message}`;
  });
});