# Custom Domain Connection Guide

This guide explains how to connect your custom domain to your Internet Computer frontend canister and verify that all assets are properly accessible.

## Prerequisites

- A registered domain name (e.g., `jpdigitalmarketing.com`)
- Access to your domain registrar's DNS management panel
- Your frontend canister ID from the Internet Computer deployment

## Step 1: Update Site Configuration

Before connecting your domain, update the site configuration to reflect your custom domain:

1. Open `frontend/src/config/site.ts`
2. Update the `displayDomain` value to your custom domain:

