---
title: "Vansvriksh"
description: "A private, collaborative family heritage platform for building, connecting and preserving family histories across generations."
purpose: "Make family history something relatives can build together, while keeping every family workspace private and access firmly under invitation and role-based control."
status: "Active"
featured: true
links:
  - label: "Open Vansvriksh"
    url: "https://vansvriksh.vtrrk.in/"
  - label: "GitHub repository"
    url: "https://github.com/vtrravikumar/family-tree"
---

## What is it?

Vansvriksh is a family heritage platform built to help people create, explore and preserve their family histories together. It brings people, relationships, photographs and stories into an interactive family tree, with separate workspaces for the families a person belongs to or manages.

The name *Vansvriksh* evokes the banyan tree — a living structure whose branches and roots connect across generations. That idea sits at the heart of the product: family histories are deeply connected, but each family's records and decisions remain its own.

## Privacy comes first

Every family workspace remains private. There are no public family trees or open directories. People sign in with Google, but an account by itself does not grant access to anyone's family. Access is extended only through an invitation to that specific family, and the permissions assigned within it.

A person can create and manage multiple family workspaces without making any of them public. When two families need to connect, **Family Bridges** lets their authorized members establish an approved connection while both family spaces remain independently private.

## What it brings together

- **Interactive family trees** — explore parent, spouse or partner, sibling, adoptive and step-family relationships through tree views.
- **Multiple family workspaces** — create and manage distinct families without combining their ownership or privacy boundaries.
- **Family Bridges** — connect two private family spaces through an explicitly approved relationship, with navigation between the connected families.
- **People and portraits** — preserve profile details, life dates, biographies and photographs, with clear visual distinctions for living and deceased members.
- **Identity and collaboration** — associate a signed-in account with the appropriate family profile, with controlled profile editing and notifications when linked profiles change.
- **Role-based access** — give each family member the appropriate Owner, Admin, Editor or Viewer permissions.

## Built with

The application uses React, TypeScript and Vite for the web experience, with a TypeScript API on Cloudflare Workers. Cloudflare D1 stores structured family data and R2 stores private profile photographs. Cloudflare Pages hosts the web application, and Google provides sign-in.

The API enforces family membership and permissions; the interface is not treated as the security boundary.

## The milestone

The first meaningful product milestone is now live: the production web application and API have been deployed, and the development-to-production promotion includes the multi-family experience, Family Bridges, profile photographs, linked-profile editing and notifications, and the refined family-tree presentation.

Vansvriksh remains an active project. The production milestone is a foundation to build on, not a claim that family heritage is ever finished.
