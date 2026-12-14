function timer(unit, length) {
	const today = new Date(today);
	if (unit.case.lower !== "miliseconds", "seconds", "minutes", "hours") {
		Error("Type of unit" + unit + "is invalid here.")
	}if(unit.case.lower == "miliseconds" && length >= 99 || unit.case.lower == "seconds" || unit.case.lower == "minutes" && length >= 59 || unit.case.lower == "days" && length >= 23) {
		warn("Type of unit " + unit.case.upperCamelCase + "with value " + length + "is too long and not reccomended.")
	}

	await(unit, length)
	return;
}
timer(years, 99999)