---
layout: base.njk
title: Home
description: Steven Holder's personal website and blog
---

<div class="hero">
  <h2>Welcome to My Digital Space</h2>
  <p>I'm Steven Holder, a web developer passionate about creating modern, responsive websites and applications with a focus on clean code and exceptional user experiences.</p>
</div>

<h2>Latest Posts</h2>

{% for post in collections.posts | reverse %}
  <article class="post">
    <h2><a href="{{ post.url }}">{{ post.data.title }}</a></h2>
    <p class="post-date">{{ post.data.date | date("MMMM Do YYYY") }}</p>
    <p class="post-excerpt">{{ post.data.excerpt }}</p>
    <a href="{{ post.url }}" class="read-more">Read more...</a>
  </article>
{% endfor %}