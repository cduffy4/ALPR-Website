import pandas as pd
df = pd.read_excel("alpr_locations.xlsx")

print(df.columns)
print(df.head(10))

#print(df.isnull().sum())
#print(df.info())

import json
alpr_locations = df.to_dict(orient="records")

with open("alpr_locations.json", "w") as file:
    json.dump(alpr_locations, file, indent=4)

print("JSON file created successfully.")