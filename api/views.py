from rest_framework.decorators import api_view
from rest_framework.response import Response
from .ml_model import recommend_ev


@api_view(['POST'])
def predict_ev(request):

    data = {
        "year": request.data["year"],
        "price_usd": request.data["price_usd"],
        "range_miles": request.data["range_miles"],
        "battery_capacity_kwh": request.data["battery_capacity_kwh"]
    }

    result = recommend_ev(data)

    return Response(result)