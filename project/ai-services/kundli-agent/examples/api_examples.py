"""
API Usage Examples
"""

import requests
import json

# Base URL - adjust according to your deployment
BASE_URL = "http://localhost:5000"

def test_generate_kundli():
    """Example: Generate Kundli"""
    url = f"{BASE_URL}/generate_kundli"
    
    data = {
        "name": "Rahul Sharma",
        "date_of_birth": "1990-05-15",
        "time_of_birth": "14:30",
        "place_of_birth": "New Delhi, India",
        "language": "english"
    }
    
    response = requests.post(url, json=data)
    
    if response.status_code == 200:
        result = response.json()
        print("✅ Kundli Generated Successfully!")
        print(f"Name: {result['name']}")
        print(f"Ascendant: {result['ascendant']['sign']}")
        print(f"Rashi: {result['rashi']['name']}")
        print(f"Nakshatra: {result['nakshatra']['name']}")
        print("\nPlanetary Positions:")
        for planet, details in result['planets'].items():
            print(f"  {planet}: {details['sign']} ({details['degree_in_sign']}°)")
    else:
        print(f"❌ Error: {response.status_code}")
        print(response.json())

def test_get_horoscope():
    """Example: Get Daily Horoscope"""
    url = f"{BASE_URL}/get_horoscope"
    
    data = {
        "birth_details": {
            "date_of_birth": "1990-05-15",
            "time_of_birth": "14:30",
            "place_of_birth": "New Delhi, India"
        },
        "prediction_type": "daily",
        "language": "english"
    }
    
    response = requests.post(url, json=data)
    
    if response.status_code == 200:
        result = response.json()
        print("✅ Horoscope Generated Successfully!")
        print(f"Prediction Type: {result['prediction_type']}")
        print(f"Birth Rashi: {result['birth_rashi']['name']}")
        print("\nDaily Predictions:")
        predictions = result['predictions']
        print(f"  General: {predictions['general']}")
        print(f"  Love: {predictions['love']}")
        print(f"  Career: {predictions['career']}")
        print(f"  Health: {predictions['health']}")
        print(f"  Finance: {predictions['finance']}")
        print(f"  Lucky Number: {predictions['lucky_number']}")
        print(f"  Lucky Color: {predictions['lucky_color']}")
        print(f"  Favorable Time: {predictions['favorable_time']}")
    else:
        print(f"❌ Error: {response.status_code}")
        print(response.json())

def test_detect_dosha():
    """Example: Detect Doshas"""
    url = f"{BASE_URL}/detect_dosha"
    
    data = {
        "birth_details": {
            "date_of_birth": "1990-05-15",
            "time_of_birth": "14:30",
            "place_of_birth": "New Delhi, India"
        },
        "language": "english"
    }
    
    response = requests.post(url, json=data)
    
    if response.status_code == 200:
        result = response.json()
        print("✅ Dosha Analysis Completed!")
        print(f"Total Doshas Found: {result['total_doshas']}")
        print(f"Active Doshas: {', '.join(result['active_doshas']) if result['active_doshas'] else 'None'}")
        print(f"Overall Assessment: {result['overall_assessment']}")
        
        print("\nDetailed Dosha Analysis:")
        for dosha_name, dosha_data in result['doshas'].items():
            if dosha_data['present']:
                print(f"\n  🔴 {dosha_name.replace('_', ' ').title()}:")
                print(f"    Severity: {dosha_data['severity']}")
                print(f"    Description: {dosha_data['description']}")
                print("    Effects:")
                for effect in dosha_data['effects']:
                    print(f"      - {effect}")
                print("    Remedies:")
                for remedy in dosha_data['remedies'][:3]:  # Show first 3 remedies
                    print(f"      - {remedy}")
        
        if result['general_remedies']:
            print("\nGeneral Remedies:")
            for remedy in result['general_remedies'][:5]:  # Show first 5
                print(f"  - {remedy}")
    else:
        print(f"❌ Error: {response.status_code}")
        print(response.json())

def test_compatibility():
    """Example: Check Compatibility"""
    url = f"{BASE_URL}/compatibility"
    
    data = {
        "person1": {
            "name": "Rahul",
            "date_of_birth": "1990-05-15",
            "time_of_birth": "14:30",
            "place_of_birth": "New Delhi, India"
        },
        "person2": {
            "name": "Priya",
            "date_of_birth": "1992-08-20",
            "time_of_birth": "10:15",
            "place_of_birth": "Mumbai, India"
        },
        "language": "english"
    }
    
    response = requests.post(url, json=data)
    
    if response.status_code == 200:
        result = response.json()
        print("✅ Compatibility Analysis Completed!")
        print(f"Person 1: {result['person1']['name']} - {result['person1']['rashi']['name']} ({result['person1']['nakshatra']['name']})")
        print(f"Person 2: {result['person2']['name']} - {result['person2']['rashi']['name']} ({result['person2']['nakshatra']['name']})")
        
        score = result['compatibility_score']
        print(f"\nCompatibility Score: {score['total_score']}/{score['max_score']} ({score['percentage']}%)")
        print(f"Recommendation: {result['recommendation']}")
        
        print("\nDetailed Analysis:")
        for analysis_point in result['analysis']:
            print(f"  - {analysis_point}")
    else:
        print(f"❌ Error: {response.status_code}")
        print(response.json())

def test_weekly_horoscope():
    """Example: Get Weekly Horoscope"""
    url = f"{BASE_URL}/get_horoscope"
    
    data = {
        "birth_details": {
            "date_of_birth": "1990-05-15",
            "time_of_birth": "14:30",
            "place_of_birth": "New Delhi, India"
        },
        "prediction_type": "weekly",
        "language": "english"
    }
    
    response = requests.post(url, json=data)
    
    if response.status_code == 200:
        result = response.json()
        print("✅ Weekly Horoscope Generated!")
        predictions = result['predictions']
        print(f"Overview: {predictions['overview']}")
        print(f"Love & Relationships: {predictions['love_relationships']}")
        print(f"Career & Business: {predictions['career_business']}")
        print(f"Health & Wellness: {predictions['health_wellness']}")
        print(f"Finance & Money: {predictions['finance_money']}")
        print(f"Key Dates: {', '.join(predictions['key_dates'])}")
        print(f"Advice: {predictions['advice']}")
    else:
        print(f"❌ Error: {response.status_code}")
        print(response.json())

def test_health_check():
    """Example: Health Check"""
    url = f"{BASE_URL}/health"
    
    response = requests.get(url)
    
    if response.status_code == 200:
        result = response.json()
        print("✅ Service is healthy!")
        print(f"Service: {result['service']}")
        print(f"Version: {result['version']}")
        print(f"Status: {result['status']}")
    else:
        print(f"❌ Service health check failed: {response.status_code}")

if __name__ == "__main__":
    print("🔮 AI Kundli & Horoscope Agent - API Examples\n")
    
    # Test all endpoints
    print("1. Testing Health Check...")
    test_health_check()
    print("\n" + "="*50 + "\n")
    
    print("2. Testing Kundli Generation...")
    test_generate_kundli()
    print("\n" + "="*50 + "\n")
    
    print("3. Testing Daily Horoscope...")
    test_get_horoscope()
    print("\n" + "="*50 + "\n")
    
    print("4. Testing Weekly Horoscope...")
    test_weekly_horoscope()
    print("\n" + "="*50 + "\n")
    
    print("5. Testing Dosha Detection...")
    test_detect_dosha()
    print("\n" + "="*50 + "\n")
    
    print("6. Testing Compatibility...")
    test_compatibility()
    print("\n" + "="*50 + "\n")
    
    print("🎉 All tests completed!")