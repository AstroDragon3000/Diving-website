/* Toggle the "responsive" class on the top nav when the menu icon is clicked */
function myFunction() {
	var x = document.getElementById("myTopnav");
	x.className = (x.className === "topnav") ? "topnav responsive" : "topnav";
}

document.addEventListener("DOMContentLoaded", function () {
	/* Course / experience filters */
	var form = document.getElementById("filters");
	if (form) {
		var cards = document.querySelectorAll("#cards .card");
		var empty = document.getElementById("empty");
		var f = { age: "f-age", cost: "f-cost", spec: "f-spec", exp: "f-exp", len: "f-len" };
		var val = function (id) { return document.getElementById(id).value; };
		var apply = function () {
			var shown = 0;
			cards.forEach(function (c) {
				var ok = true;
				if (val(f.age) !== "" && +c.dataset.age > +val(f.age)) ok = false;      /* old enough */
				if (val(f.cost) !== "" && +c.dataset.cost > +val(f.cost)) ok = false;  /* within budget */
				if (val(f.spec) !== "" && c.dataset.spec !== val(f.spec)) ok = false;
				if (val(f.exp) !== "" && +c.dataset.exp > +val(f.exp)) ok = false;     /* enough dives */
				if (val(f.len) !== "" && +c.dataset.length > +val(f.len)) ok = false;
				c.hidden = !ok;
				if (ok) shown++;
			});
			empty.hidden = shown !== 0;
		};
		form.addEventListener("input", apply);
		document.getElementById("f-clear").addEventListener("click", function () { form.reset(); apply(); });
	}

	/* Gallery: cycle the photos in each album card */
	document.querySelectorAll(".cycler").forEach(function (c, n) {
		var imgs = c.querySelectorAll("img"), i = 0;
		if (imgs.length < 2) return;
		setTimeout(function () {
			setInterval(function () {
				imgs[i].classList.remove("on");
				i = (i + 1) % imgs.length;
				imgs[i].classList.add("on");
			}, 2500);
		}, n * 600);
	});

	/* Contact form: clears the boxes and shows a "sent" message (nothing is actually sent) */
	var cf = document.getElementById("contact-form");
	if (cf) {
		var sent = document.getElementById("sent");
		cf.addEventListener("submit", function (e) {
			e.preventDefault();
			cf.reset();
			sent.hidden = false;
		});
		/* hide the message again as soon as the visitor starts typing a new one */
		cf.addEventListener("input", function () { sent.hidden = true; });
	}
});
