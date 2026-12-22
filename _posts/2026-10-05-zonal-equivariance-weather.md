---
layout: post
display_venue: "TCCML @ NeurIPS"
title: "Position Dependence and Zonal Equivariance in Weather Foundation Models"
date: 2026-10-05 00:00:00 +00:00
categories: research
author: "Putri van der Linden"
authors: "<strong>Putri A. van der Linden</strong>"
venue: "TCCML @ NeurIPS 2026"
paper: https://openreview.net/forum?id=HBf9IHGLxy
---

Pretrained neural weather models exhibit strong forecast skill, but it remains unclear how much their predictions depend on absolute position. We ask whether, and to what extent, increasing *zonal equivariance* (consistency under longitudinal rotations) can improve pretrained forecasts. We audit Aurora, GraphCast, and FourCastNet by jointly rotating atmospheric states, exposed static fields, and spatial forcings. All models show nonzero equivariance defects that generally grow with forecast lead time. We then interpolate between the original forecasts and their equivariant group projections, assessing changes in forecast skill using paired bootstrap confidence intervals. Full projection degrades skill across all evaluated models, variables, and lead times. Weak projection yields small improvements for several Aurora and GraphCast settings, supported by the confidence intervals, but harms FourCastNet. These results motivate treating zonal equivariance as a tunable hypothesis to evaluate empirically, rather than an exact constraint to assume.
