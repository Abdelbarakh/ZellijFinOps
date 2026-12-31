from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from pathlib import Path
from functools import partial
import os,json
root=Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=root/"dist"))
Thread(target=server.serve_forever,daemon=True).start()
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"),args=["--no-sandbox"])
  for width,mode in [(1440,"light"),(1440,"dark"),(390,"light"),(320,"dark")]:
   page=b.new_page(viewport={"width":width,"height":920},accept_downloads=True)
   errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
   page.goto(f"http://127.0.0.1:{server.server_port}/")
   page.locator("#theme").wait_for()
   if mode=="light":page.locator("#theme").click()
   if page.locator("#invoke").count():
    page.locator("#invoke").click();assert "success" in page.locator("tbody").inner_text()
    page.locator("#payload").fill("{}");page.locator("#enqueue").click();page.locator("#drain").click()
    assert "dead-letter" in page.locator("tbody").inner_text()
   else:
    page.locator("#sample").click();assert page.locator("tbody tr").count()>0
    page.locator("#file").set_input_files(root/"fixtures"/"sample.json")
    page.wait_for_function("document.querySelector('.contextmode').textContent.includes('Imported data')")
    page.locator("#sample").click()
   with page.expect_download() as e:page.locator("#export").click()
   assert isinstance(json.loads(Path(e.value.path()).read_text()),dict)
   if os.getenv("CAPTURE") and width!=320:page.screenshot(path=root/"assets"/("dashboard-"+("mobile" if width==390 else mode)+".png"),full_page=True)
   page.locator("#search").fill("never-matches-xyz");assert page.locator("tbody tr").count()==0
   page.locator("#search").fill("")
   for lang in ["en","de","fr","ar","es","pt-BR","zh-CN","ja","ko","hi","tr"]:
    page.locator("#language").select_option(lang)
    assert page.locator("html").get_attribute("dir")==("rtl" if lang=="ar" else "ltr")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+2"),(width,lang)
   page.reload();assert page.locator("#language").input_value()=="tr";assert not errors,errors
   page.close()
  b.close()
finally:server.shutdown();server.server_close()
print("4 viewport/theme combinations × 11 locale selections; data processing, filtering and JSON export passed")
