import requests
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def ask_fd_ai(question, fd_data, principal, tenure, compounding):
    """Get AI recommendation using Ollama"""
    
    # Format bank data for context
    bank_info = "\n".join([
        f"- {bank['name']}: {bank['rate']}% p.a."
        for bank in fd_data
    ])
    
    prompt = f"""You are a professional financial advisor specializing in Fixed Deposits in India.

Current Market FD Rates:
{bank_info}

User Investment Details:
- Principal: ₹{principal:,}
- Tenure: {tenure} months ({tenure/12:.1f} years)
- Compounding: {compounding}

User Question: {question}

Provide a concise, professional recommendation considering:
1. Current market rates
2. Bank reputation
3. Tenure alignment
4. Tax implications for Indian residents

Keep response under 150 words."""

    try:
        response = requests.post(
            "http://localhost:11434/api/generate",
            json={
                "model": "gemma3:1b",
                "prompt": prompt,
                "stream": False,
                "temperature": 0.7
            },
            timeout=30
        )
        
        if response.status_code == 200:
            return response.json().get("response", "Unable to generate response.")
        else:
            logger.error(f"Ollama error: {response.status_code}")
            return "Error communicating with AI model."
    
    except requests.exceptions.ConnectionError:
        return "Cannot connect to Ollama. Make sure it's running on localhost:11434"
    except requests.exceptions.Timeout:
        return "AI model took too long to respond. Please try again."
    except Exception as e:
        logger.error(f"AI error: {e}")
        return f"Error: {str(e)}"
