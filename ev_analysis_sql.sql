create database ev_cars;
use ev_cars;
select * from ev_models;

-- Find the top 5 brands with the highest total annual sales-- 
SELECT brand, SUM(annual_sales_units) AS total_sales
FROM ev_models
GROUP BY brand
ORDER BY total_sales DESC
LIMIT 5;

-- Calculate the average price of EVs by market segment.
SELECT market_segment, round(avg(price_usd)) AS avg_price
FROM ev_models
GROUP BY market_segment;

-- List all models with a driving range greater than 350 miles. 

SELECT brand, model, range_miles
FROM ev_models
WHERE range_miles > 350
ORDER BY range_miles DESC;

-- Find the average battery capacity per country of origin.
SELECT country_of_origin, AVG(battery_capacity_kwh) AS avg_battery
FROM ev_models
GROUP BY country_of_origin;

-- Identify the top 3 fastest accelerating EVs (lowest 0‑60 mph time).
 SELECT brand, model, acceleration_0_60_mph
FROM ev_models
ORDER BY acceleration_0_60_mph ASC
LIMIT 3;

--  Count how many models exist for each body type.
SELECT body_type, COUNT(*) AS model_count
FROM ev_models
GROUP BY body_type;

-- Find the top 3 models by sales in each country
 SELECT country_of_origin, brand, model, annual_sales_units
FROM (
    SELECT country_of_origin, brand, model, annual_sales_units,
           RANK() OVER (PARTITION BY country_of_origin ORDER BY annual_sales_units DESC) AS rank_in_country
    FROM ev_models
) ranked
WHERE rank_in_country <= 3
ORDER BY country_of_origin, rank_in_country;

-- Compare average price vs average customer rating by market segment
SELECT market_segment,
       round(AVG(price_usd),2) AS avg_price,
       round(AVG(customer_rating),2) AS avg_rating
FROM ev_models
GROUP BY market_segment
ORDER BY avg_price DESC;

--  Find models that have above‑average range compared to their segment
SELECT brand, model, market_segment, range_miles
FROM ev_models e
WHERE range_miles > (
    SELECT round(AVG(range_miles),2)
    FROM ev_models
    WHERE market_segment = e.market_segment
);

--  Year‑over‑year sales growth by brand
SELECT brand, year,
       SUM(annual_sales_units) AS yearly_sales,
       SUM(annual_sales_units) - LAG(SUM(annual_sales_units)) OVER (PARTITION BY brand ORDER BY year) AS yoy_growth
FROM ev_models
GROUP BY brand, year
ORDER BY brand, year;

--  Find the most “efficient” EVs (range per kWh of battery capacity)
SELECT brand, model, battery_capacity_kwh, range_miles,
       round((range_miles / battery_capacity_kwh),2) AS miles_per_kwh
FROM ev_models
ORDER BY miles_per_kwh DESC
LIMIT 10;



