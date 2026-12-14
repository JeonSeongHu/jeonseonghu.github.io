---
layout: portfolio
title: About
permalink: /
redirect_from:
  - /about-me/
comments: false
custom_css_class: portfolio-page
lang: en
---

<div class="pf-home">

<div class="pf-split">
<div class="pf-split-main">

<section class="pf-sec pf-hsec" id="news">
	{% assign news = site.data.news %}
	{% assign months = "Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec" | split: "," %}
	<header class="pf-hhead pf-hhead--row">
		<h2 class="pf-sec-title">News &amp; notes</h2>
		<div class="pf-nticker" data-ticker aria-label="Latest news">
			<ol class="pf-nticker-list">
				{% for n in news limit: 5 %}
				{% assign cat = n.category | downcase %}
				{% assign parts = n.date | split: "." %}
				<li class="pf-nt-item{% if forloop.first %} is-active{% endif %}" data-cat="{{ cat }}">
					<span class="pf-nt-date">{% if parts.size > 1 %}{% assign mi = parts[1] | plus: 0 | minus: 1 %}<time datetime="{{ parts[0] }}-{{ parts[1] }}">{{ months[mi] }} {{ parts[0] }}</time>{% else %}{{ parts[0] }}{% endif %}</span>
					<span class="pf-nt-cat pf-cat--{{ cat }}">{% include icon.html name=cat size=14 %}</span>
					<span class="pf-nt-text">{{ n.text }}</span>
				</li>
				{% endfor %}
			</ol>
		</div>
		<div class="pf-nhead-right">
			<div class="pf-pills" role="group" aria-label="Filter news by category">
				<button type="button" class="pf-pill-f is-active" data-filter="all" aria-pressed="true">All</button>
				{% assign cats = "Paper,Honor,Career,Education,Community" | split: "," %}{% for cat in cats %}
				<button type="button" class="pf-pill-f" data-filter="{{ cat | downcase }}" aria-pressed="false">{{ cat }}</button>
				{% endfor %}
			</div>
			<button type="button" class="pf-ntoggle pf-ntoggle--head" data-news-toggle aria-expanded="false" aria-controls="news-all"><span data-label>Show all</span>{% include icon.html name="chevron-down" size=16 %}</button>
		</div>
	</header>
	<div class="pf-nfull" id="news-all">
	{% assign years = news | group_by_exp: "n", "n.date | slice: 0, 4" %}
	{% assign latest_done = false %}
	<ol class="pf-ntl" data-news>
		{% for y in years %}
		<li class="pf-nyear{% if forloop.first %} is-open{% endif %}" data-year="{{ y.name }}">
			<button type="button" class="pf-nyear-head" aria-expanded="{% if forloop.first %}true{% else %}false{% endif %}" aria-controls="news-{{ y.name }}">
				<span class="pf-nyear-year">{{ y.name }}</span>
				<span class="pf-nyear-track" aria-hidden="true"><i></i></span>
				<span class="pf-nyear-rule"><span class="pf-nyear-count" data-count>{{ y.size }} {% if y.size == 1 %}item{% else %}items{% endif %}</span>{% include icon.html name="chevron-down" size=16 %}</span>
			</button>
			<div class="pf-nyear-body" id="news-{{ y.name }}"><div>
				<ol class="pf-nyear-list">
					{% for n in y.items %}
					{% assign cat = n.category | downcase %}
					{% assign parts = n.date | split: "." %}
					<li class="pf-nrow{% unless latest_done %} is-latest{% endunless %}" data-cat="{{ cat }}">
						{% assign latest_done = true %}
						<span class="pf-nrow-date">{% if parts.size > 1 %}{% assign mi = parts[1] | plus: 0 | minus: 1 %}<time datetime="{{ parts[0] }}-{{ parts[1] }}">{{ months[mi] }}</time>{% endif %}</span>
						<span class="pf-nrow-track" aria-hidden="true"><i></i></span>
						<span class="pf-nrow-cat pf-cat--{{ cat }}">{% include icon.html name=cat size=14 %}{{ n.category }}</span>
						<div class="pf-nrow-body">
							<p class="pf-nrow-text">{{ n.text }}</p>
							{% if n.detail %}
							<div class="pf-nrow-more"><div>
								<p class="pf-nrow-detail">{{ n.detail }}</p>
								{% if n.links %}<p class="pf-nrow-links">{% for l in n.links %}{% assign first = l.url | slice: 0 %}{% if first == "#" %}<a href="{{ l.url }}">{{ l.label }}<span class="pf-arr" aria-hidden="true">↓</span></a>{% else %}<a href="{{ l.url }}" target="_blank" rel="noopener">{{ l.label }}<span class="pf-arr" aria-hidden="true">↗</span></a>{% endif %}{% endfor %}</p>{% endif %}
							</div></div>
							{% endif %}
						</div>
					</li>
					{% endfor %}
				</ol>
			</div></div>
		</li>
		{% endfor %}
	</ol>
	<div class="pf-ntoggle-row">
		<button type="button" class="pf-ntoggle" data-news-collapse aria-controls="news-all"><span>Show less</span>{% include icon.html name="chevron-down" size=16 %}</button>
	</div>
	</div>
</section>

<section class="pf-sec pf-hsec" id="publications">
	<header class="pf-hhead">
		<h2 class="pf-sec-title">Featured research</h2>
		<a class="pf-sec-link" href="{{ site.baseurl }}/publications/">All publications<span class="pf-link-arrow" aria-hidden="true">→</span></a>
	</header>

	{% assign pubs = site.projects | where: "type", "publication" | sort: "date" | reverse %}
	{% assign feat = site.data.upcoming | where: "featured", true %}
	{% assign pub_slots = 4 | minus: feat.size %}
	<div class="pf-gallery">
		{% for pub in feat %}
		{% assign main_link = pub.project_link | default: pub.link %}
		<article class="pf-gcard">
			{% if main_link %}<a class="pf-gcard-media" href="{{ main_link }}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">{% else %}<div class="pf-gcard-media" aria-hidden="true">{% endif %}
				{% if pub.image and pub.image != "" %}<img src="{{ pub.image }}" alt="" loading="lazy">{% endif %}
			{% if main_link %}</a>{% else %}</div>{% endif %}
			<div class="pf-gcard-body">
				<div class="pf-gcard-venue"><span>{{ pub.venue }}</span></div>
				<h3 class="pf-gcard-title">{% if main_link %}<a href="{{ main_link }}" target="_blank" rel="noopener">{{ pub.title }}</a>{% else %}{{ pub.title }}{% endif %}</h3>
				<p class="pf-gcard-authors">
					{% assign authors = pub.authors | split: ", " %}
					{% for author in authors %}{% if author contains "Seonghu Jeon" %}<span class="pf-pub-me">{{ author }}</span>{% else %}{{ author }}{% endif %}{% unless forloop.last %}, {% endunless %}{% endfor %}
				</p>
				<div class="pf-gcard-links">
					{% if pub.link and pub.link != "" %}<a href="{{ pub.link }}" target="_blank" rel="noopener">paper</a>{% endif %}
					{% if pub.project_link and pub.project_link != "" %}<a href="{{ pub.project_link }}" target="_blank" rel="noopener">project</a>{% endif %}
					{% if pub.code and pub.code != "" %}<a href="{{ pub.code }}" target="_blank" rel="noopener">code</a>{% endif %}
				</div>
			</div>
		</article>
		{% endfor %}
		{% for pub in pubs limit: pub_slots %}
		<article class="pf-gcard">
			<a class="pf-gcard-media" href="{{ site.baseurl }}{{ pub.url }}" tabindex="-1" aria-hidden="true">
				{% if pub.image and pub.image != "" %}<img src="{{ pub.image }}" alt="" loading="lazy">{% endif %}
			</a>
			<div class="pf-gcard-body">
				<div class="pf-gcard-venue">
					<span>{{ pub.venue }}</span>
					{% if pub.oral %}<span class="pf-oral-badge">{% include icon.html name="honor" size=13 %}Long Oral</span>{% endif %}
				</div>
				<h3 class="pf-gcard-title"><a href="{{ site.baseurl }}{{ pub.url }}">{{ pub.title }}</a></h3>
				<p class="pf-gcard-authors">
					{% assign authors = pub.authors | split: ", " %}
					{% for author in authors %}{% if author contains "Seonghu Jeon" %}<span class="pf-pub-me">{{ author }}</span>{% else %}{{ author }}{% endif %}{% unless forloop.last %}, {% endunless %}{% endfor %}
				</p>
				<div class="pf-gcard-links">
					{% if pub.link and pub.link != "" %}<a href="{{ pub.link }}" target="_blank" rel="noopener">paper</a>{% endif %}
					{% if pub.project_link and pub.project_link != "" %}<a href="{{ pub.project_link }}" target="_blank" rel="noopener">project</a>{% endif %}
					{% if pub.code and pub.code != "" %}<a href="{{ pub.code }}" target="_blank" rel="noopener">code</a>{% endif %}
				</div>
			</div>
		</article>
		{% endfor %}
	</div>
</section>

</div>

<aside class="pf-split-side" aria-label="About">
	<div class="pf-side-photo">
		<img src="{{ site.baseurl }}/assets/images/profile_400.png" alt="Portrait of Seonghu Jeon" width="400" height="500" loading="eager" fetchpriority="high" decoding="async">
	</div>
	<h1 class="pf-side-name">Seonghu Jeon</h1>
	<div class="pf-side-bio">
		<p>I am an integrated M.S./Ph.D. student at <b>KAIST CVLAB</b>, advised by <b>Prof. Seungryong Kim</b>.</p>
		<p>I am also a research intern at <b>MAUM AI</b>&rsquo;s WoRV Division, Future Intelligence Lab, working on robotics foundation models.</p>
		<p>I received my <b>B.S.</b> in Computer Science and Engineering from <b>Korea University</b> with Great Honors.</p>
	</div>
	<nav class="pf-hero-links" aria-label="Links">
		<a href="{{ site.baseurl }}/cv/">{% include icon.html name="cv" size=15 %}CV<span class="pf-arr" aria-hidden="true">↗</span></a>
		<a href="https://scholar.google.com/citations?user=XavKlZQAAAAJ" target="_blank" rel="noopener">{% include icon.html name="scholar" size=15 %}Google Scholar<span class="pf-arr" aria-hidden="true">↗</span></a>
		<a href="https://github.com/JeonSeongHu" target="_blank" rel="noopener">{% include icon.html name="github" size=15 %}GitHub<span class="pf-arr" aria-hidden="true">↗</span></a>
	</nav>
	<div class="pf-side-exp" id="experience">
		<h2 class="pf-side-h">Experience</h2>
		<ul>
			{% for e in site.data.experience %}
			<li{% if e.now %} class="is-now"{% endif %}><span class="pf-side-role">{{ e.role }}</span><span class="pf-side-org">{{ e.org }}</span></li>
			{% endfor %}
		</ul>
	</div>
</aside>
</div>

<section class="pf-sec pf-hsec" id="focus">
	<header class="pf-hhead">
		<h2 class="pf-sec-title">Focus</h2>
	</header>
	<div class="pf-hub" data-focus>
		{% include focus-hub.html %}
		<div class="pf-hub-cards">
			<div class="pf-hcard" data-side="plan">
				<h3 class="pf-hcard-term">Agentic Robotics</h3>
				<p class="pf-hcard-desc"><b>Prefrontal cortex:</b> planning what to do and in what order.</p>
			</div>
			<div class="pf-hcard" data-side="talk">
				<h3 class="pf-hcard-term">Human-Robot Interaction</h3>
				<p class="pf-hcard-desc"><b>Language areas:</b> communicating with people.</p>
			</div>
			<div class="pf-hcard" data-side="predict">
				<h3 class="pf-hcard-term">3D/4D World Modeling</h3>
				<p class="pf-hcard-desc"><b>Cerebellum:</b> geometric understanding and world modeling, for predicting the future and precise manipulation.</p>
			</div>
		</div>
	</div>
</section>

<div class="pf-fab" data-fab>
	<div class="pf-fab-panel" id="pf-fab-panel" hidden>
		<a href="#news">News<span class="pf-arr" aria-hidden="true">↓</span></a>
		<a href="#publications">Research<span class="pf-arr" aria-hidden="true">↓</span></a>
		<a href="#focus">Focus<span class="pf-arr" aria-hidden="true">↓</span></a>
	</div>
	<button type="button" class="pf-fab-btn" aria-expanded="false" aria-controls="pf-fab-panel" aria-label="Jump to a section">
		<span class="pf-fab-open">{% include icon.html name="menu" size=18 %}</span>
		<span class="pf-fab-close">{% include icon.html name="close" size=18 %}</span>
	</button>
</div>

</div>

<script src="{{ site.baseurl }}/assets/js/home.js" defer></script>
