"""Ejecutar con Python, numpy y scikit-learn, desde este directorio."""
import json
from pathlib import Path
from urllib.request import urlopen
import numpy as np
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix, roc_auc_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

origen = 'https://raw.githubusercontent.com/jbrownlee/Datasets/master/pima-indians-diabetes.data.csv'
datos = np.loadtxt(urlopen(origen), delimiter=',')
X, y = datos[:, :8].copy(), datos[:, 8]
X[:, 1:6] = np.where(X[:, 1:6] == 0, np.nan, X[:, 1:6])
a, b, c, d = train_test_split(X, y, test_size=.3, random_state=42, stratify=y)
modelo = make_pipeline(SimpleImputer(strategy='median'), StandardScaler(),
                       LogisticRegression(class_weight='balanced', random_state=42, max_iter=1000))
modelo.fit(a, c)
imputador, escala, clasificador = modelo.steps
prob = modelo.predict_proba(b)[:, 1]
tn, fp, fn, tp = confusion_matrix(d, prob >= .5).ravel().tolist()
salida = dict(medianas=imputador[1].statistics_.tolist(), medias=escala[1].mean_.tolist(),
              escalas=escala[1].scale_.tolist(), pesos=clasificador[1].coef_[0].tolist(),
              intercepto=clasificador[1].intercept_[0], entrenamiento=len(a), prueba=len(b),
              matriz=[[tn, fp], [fn, tp]], auc=roc_auc_score(d, prob))
ejemplos = []
for i in [0, 1]:
    fila = X[i:i+1]
    ejemplos.append(dict(valores=[None if np.isnan(v) else v for v in fila[0]],
                         esperado=modelo.predict_proba(fila)[0, 1]))
salida['ejemplos'] = ejemplos
Path('modelo.json').write_text(json.dumps(salida, indent=2))
print(salida['matriz'], salida['auc'])
