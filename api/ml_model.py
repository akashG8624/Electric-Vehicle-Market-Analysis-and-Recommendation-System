import pandas as pd
from sklearn.neighbors import NearestNeighbors
from sklearn.preprocessing import StandardScaler

df = pd.read_csv("ev_market_2026.csv")

features = [
    "year",
    "price_usd",
    "range_miles",
    "battery_capacity_kwh"
]

X = df[features]

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

knn = NearestNeighbors(
    n_neighbors=5,
    metric="euclidean"
)

knn.fit(X_scaled)


def recommend_ev(data):

    user_df = pd.DataFrame([data])

    user_scaled = scaler.transform(user_df)

    distances, indices = knn.kneighbors(user_scaled)

    similar = df.iloc[indices[0]]

    best = similar.sort_values(
        by="customer_rating",
        ascending=False
    ).iloc[0]

    return {
        "similar_cars": similar.to_dict("records"),
        "recommended_car": best.to_dict()
    }