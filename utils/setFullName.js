export const setFullName = (figure, t) => {
  let fullname = "";

  if (!figure.first_name || figure.first_name.trim() == "") return null;

  fullname = `${t("sheikh")} ${figure.first_name}`;
  fullname +=
    figure.second_name && typeof figure.second_name != "undefined"
      ? ` ${t("bin")} ${figure.second_name}`
      : "";
  fullname +=
    figure.third_name && typeof figure.third_name != "undefined"
      ? ` ${t("bin")} ${figure.third_name}`
      : "";
  fullname +=
    figure.fourth_name && typeof figure.fourth_name != "undefined"
      ? ` ${t("bin")} ${figure.fourth_name}`
      : "";
  fullname +=
    figure.last_name && typeof figure.last_name != "undefined"
      ? ` ${figure.last_name}`
      : "";

  return fullname.trim();
};
