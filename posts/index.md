---
layout: base.njk
title: Posts
description: All blog posts by Steven Holder
---

<h1>Posts</h1>

{% for post in collections.posts %}
  <article class="post">
    <h2><a href="{{ post.url }}">{{ post.data.title }}</a></h2>
    <p class="post-date">{{ post.data.date | date("MMMM Do YYYY") }}</p>
    <p class="post-excerpt">{{ post.data.excerpt }}</p>
    <a href="{{ post.url }}" class="read-more">Read more...</a>
  </article>
{% endfor %}