"""Read only the public all-time count. Never publish HTML or account details."""
import os
import re
import time
from html.parser import HTMLParser
from urllib.error import URLError
from urllib.request import urlopen


class VisibleText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
        self.skip = False

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style"):
            self.skip = True

    def handle_endtag(self, tag):
        if tag in ("script", "style"):
            self.skip = False

    def handle_data(self, text):
        if not self.skip:
            self.parts.append(text)


def parse_total(page):
    parser = VisibleText()
    parser.feed(page)
    text = " ".join(parser.parts)
    if not re.search(r"\bAnuraj77\b", text, re.I):
        return None
    matches = re.findall(r"\b([\d,]+)\s+problems?\s+solved for all time\b", text, re.I)
    if len(matches) == 1 and matches[0].replace(",", "").isdigit():
        return int(matches[0].replace(",", ""))
    return None


def main():
    checked = int(time.time())
    try:
        with urlopen("https://codeforces.com/profile/Anuraj77?locale=en", timeout=25) as response:
            total = parse_total(response.read().decode("utf-8"))
    except (URLError, TimeoutError) as error:
        print(f"::warning::Profile unavailable ({error}). Keeping last verified total.")
        return
    if not total:
        print("::warning::Could not identify profile total. Keeping last verified total.")
        return
    print(f"Verified profile total: {total}")
    with open(os.environ["GITHUB_OUTPUT"], "a") as output:
        output.write(f"total={total}\nchecked={checked}\n")


if __name__ == "__main__":
    main()
