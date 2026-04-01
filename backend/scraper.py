import requests
from bs4 import BeautifulSoup
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def get_fd_rates():
    """Scrape FD rates from PaisaBazaar corporate FDs"""
    try:
        rates = scrape_paisabazaar_corporate()
        if rates:
            logger.info(f"Fetched {len(rates)} corporate FDs from PaisaBazaar")
            return rates
    except Exception as e:
        logger.warning(f"PaisaBazaar scrape failed: {e}")
    
    # Fallback to hardcoded rates
    return get_fallback_rates()

def scrape_paisabazaar_corporate():
    """Scrape corporate FD rates from PaisaBazaar"""
    url = "https://www.paisabazaar.com/fixed-deposit/corporate-fixed-deposit/"
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
    }
    
    try:
        response = requests.get(url, headers=headers, timeout=10)
        response.raise_for_status()
        soup = BeautifulSoup(response.content, "lxml")
        
        companies = []
        colors = [
            "hsl(152, 55%, 50%)", "hsl(190, 70%, 50%)", "hsl(170, 50%, 45%)",
            "hsl(200, 60%, 55%)", "hsl(160, 55%, 48%)", "hsl(145, 60%, 45%)",
            "hsl(220, 65%, 50%)", "hsl(180, 60%, 45%)", "hsl(210, 70%, 55%)",
            "hsl(165, 55%, 50%)", "hsl(195, 65%, 48%)", "hsl(175, 60%, 52%)",
        ]
        
        # Find the main FD table
        table = soup.find("table")
        if table:
            rows = table.find_all("tr")[1:]  # Skip header
            
            for idx, row in enumerate(rows[:15]):
                cols = row.find_all("td")
                if len(cols) >= 6:
                    try:
                        company_name = cols[0].get_text(strip=True)
                        credit_rating = cols[1].get_text(strip=True)
                        highest_rate = cols[2].get_text(strip=True)
                        rate_1yr = cols[3].get_text(strip=True)
                        rate_3yr = cols[4].get_text(strip=True)
                        rate_5yr = cols[5].get_text(strip=True)
                        
                        # Extract numeric rate (use highest or 3-year as default)
                        try:
                            rate = float(highest_rate.replace("%", "").strip())
                        except:
                            try:
                                rate = float(rate_3yr.replace("%", "").strip())
                            except:
                                rate = 7.0
                        
                        companies.append({
                            "name": company_name,
                            "rate": rate,
                            "color": colors[idx % len(colors)],
                            "rating": credit_rating,
                            "rates": {
                                "1yr": rate_1yr,
                                "3yr": rate_3yr,
                                "5yr": rate_5yr
                            }
                        })
                    except (ValueError, AttributeError) as e:
                        logger.debug(f"Skipping row: {e}")
                        continue
        
        return companies if companies else None
    except Exception as e:
        logger.error(f"PaisaBazaar scraping error: {e}")
        return None

def get_fallback_rates():
    """Return fallback corporate FD rates if scraping fails"""
    return [
        {"name": "Shriram Finance", "rate": 7.60, "color": "hsl(152, 55%, 50%)", "rating": "ICRA-AA+/Stable"},
        {"name": "Mahindra Finance", "rate": 7.50, "color": "hsl(190, 70%, 50%)", "rating": "CRISIL AA+/Stable"},
        {"name": "Bajaj Finance", "rate": 7.45, "color": "hsl(170, 50%, 45%)", "rating": "CRISIL AAA/Stable"},
        {"name": "PNB Housing Finance", "rate": 7.40, "color": "hsl(200, 60%, 55%)", "rating": "ICRA AA/Stable"},
        {"name": "Muthoot Finance", "rate": 7.35, "color": "hsl(160, 55%, 48%)", "rating": "CRISIL AA-/Stable"},
        {"name": "IIFL Finance", "rate": 7.30, "color": "hsl(145, 60%, 45%)", "rating": "IND AA-/Stable"},
        {"name": "Cholamandalam Finance", "rate": 7.25, "color": "hsl(220, 65%, 50%)", "rating": "CRISIL AA/Stable"},
        {"name": "LIC Housing Finance", "rate": 7.20, "color": "hsl(180, 60%, 45%)", "rating": "CRISIL AAA/Stable"},
    ]
