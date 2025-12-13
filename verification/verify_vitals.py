from playwright.sync_api import sync_playwright

def verify_vital_signs(page):
    page.goto("http://localhost:3000")

    # Wait for dashboard
    page.wait_for_selector("text=Medical Tool Suite")

    # Click on Vitals Interp tool
    # It has id 'vitals', and text "Vitals Interp"
    # We can search by text "Vitals Interp" or "Assessment" category

    page.click("text=Vitals Interp")

    # Verify the tool is open
    page.wait_for_selector("text=Paediatric Vitals Interpretation")

    # Check for granular age input
    page.wait_for_selector("text=Patient Age")
    page.wait_for_selector("select")

    # Fill in age: 3 months
    page.fill("input[placeholder='Value']", "3")
    page.select_option("select", "months")

    # Take screenshot
    page.screenshot(path="verification/vital_signs.png")
    print("Screenshot saved to verification/vital_signs.png")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            verify_vital_signs(page)
        except Exception as e:
            print(f"Error: {e}")
            page.screenshot(path="verification/error.png")
        finally:
            browser.close()
