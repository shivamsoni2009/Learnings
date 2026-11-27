from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.chrome.options import Options
import time

# Start Chrome browser
options = Options()
# options.add_argument("--headless")

driver = webdriver.Chrome(options=options)

# Go to dummy login site
driver.get("https://the-internet.herokuapp.com/login")

# Wait for elements to load
driver.implicitly_wait(10)

# Locate username & password fields
username_field = driver.find_element(By.ID, "username")
password_field = driver.find_element(By.ID, "password")

# Enter values
username_field.send_keys("tomsmith")           # Valid dummy username
password_field.send_keys("SuperSecretPassword!")  # Valid dummy password

# Submit login form
password_field.send_keys(Keys.RETURN)

# Wait to see the result
time.sleep(5)

# Close browser
driver.quit()
