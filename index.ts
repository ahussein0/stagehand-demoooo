import { Stagehand, Page, BrowserContext } from "@browserbasehq/stagehand";
import StagehandConfig from "./stagehand.config.js";
import chalk from "chalk";
import boxen from "boxen";
import { drawObserveOverlay, clearOverlays, actWithCache } from "./utils.js";
import { z } from "zod";
import { createProviderDefinedToolFactoryWithOutputSchema } from "@ai-sdk/provider-utils";

async function main({ page }: { page: Page; }) {
  console.log("🚀 Simple Form Automation Demo");
  console.log("===============================");

  // Navigate to a simple form website
  await page.goto("https://httpbin.org/forms/post");
  console.log("✅ Navigated to form page");

  // Fill out a simple form
  await page.act("Type 'John Doe' into the customer name field");
  await page.act("Type 'john@example.com' into the email field");
  await page.act("Type 'Software Engineer' into the occupation field");
  
  console.log("✅ Form filled out successfully");
  
  // Extract the form data to verify
  const { formData } = await page.extract({
    instruction: "Extract the form fields and their values",
    schema: z.object({
      formData: z.object({
        customer: z.string(),
        email: z.string(),
        occupation: z.string()
      })
    })
  });
  
  console.log("📋 Extracted form data:", formData);
  console.log("✅ Automation completed successfully!");
}
async function run() {
  const stagehand = new Stagehand({
    ...StagehandConfig,
  });
  await stagehand.init();

  const page = stagehand.page;
  const context = stagehand.context;
  await main({
    page,
  });
  await stagehand.close();
}

run();