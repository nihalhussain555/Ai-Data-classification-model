"""
Machine Learning Models Module
Handles model training, evaluation, and predictions
"""

import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.neighbors import KNeighborsClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix
import json


class DataProcessor:
    """Handles data loading, preprocessing, and splitting"""

    def __init__(self):
        self.label_encoders = {}
        self.feature_columns = None
        self.target_column = None

    def prepare_data(self, data, headers):
        """
        Prepare data for training
        
        Args:
            data: List of dictionaries representing rows
            headers: List of column names
            
        Returns:
            DataFrame with processed data
        """
        df = pd.DataFrame(data)
        
        # Identify target column (last column)
        self.target_column = headers[-1]
        self.feature_columns = headers[:-1]
        
        # Encode categorical features
        for col in df.columns:
            if df[col].dtype == 'object':
                le = LabelEncoder()
                df[col] = le.fit_transform(df[col].astype(str))
                self.label_encoders[col] = le
        
        return df

    def split_data(self, df, test_size=0.2):
        """
        Split data into training and testing sets
        
        Args:
            df: DataFrame with prepared data
            test_size: Proportion of data for testing
            
        Returns:
            X_train, X_test, y_train, y_test
        """
        X = df[self.feature_columns]
        y = df[self.target_column]
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=test_size, random_state=42, stratify=y
        )
        
        return X_train, X_test, y_train, y_test


class ClassificationModel:
    """Handles model training and evaluation"""

    def __init__(self, algorithm='logistic_regression'):
        """
        Initialize model with selected algorithm
        
        Args:
            algorithm: String identifier for algorithm
        """
        self.algorithm = algorithm
        self.model = self._create_model()
        self.class_labels = None

    def _create_model(self):
        """Create model based on algorithm selection"""
        algorithms = {
            'logistic_regression': LogisticRegression(max_iter=1000, random_state=42),
            'decision_tree': DecisionTreeClassifier(random_state=42, max_depth=10),
            'knn': KNeighborsClassifier(n_neighbors=5),
            'random_forest': RandomForestClassifier(n_estimators=100, random_state=42),
        }
        return algorithms.get(self.algorithm, LogisticRegression(max_iter=1000, random_state=42))

    def train(self, X_train, y_train):
        """
        Train the model
        
        Args:
            X_train: Training features
            y_train: Training labels
        """
        self.model.fit(X_train, y_train)
        self.class_labels = sorted(np.unique(y_train).tolist())

    def evaluate(self, X_test, y_test):
        """
        Evaluate model performance
        
        Args:
            X_test: Testing features
            y_test: Testing labels
            
        Returns:
            Dictionary with evaluation metrics
        """
        y_pred = self.model.predict(X_test)
        
        accuracy = accuracy_score(y_test, y_pred)
        precision = precision_score(y_test, y_pred, average='weighted', zero_division=0)
        recall = recall_score(y_test, y_pred, average='weighted', zero_division=0)
        f1 = f1_score(y_test, y_pred, average='weighted', zero_division=0)
        cm = confusion_matrix(y_test, y_pred, labels=self.class_labels)
        
        return {
            'accuracy': accuracy,
            'precision': precision,
            'recall': recall,
            'f1': f1,
            'confusion_matrix': cm.tolist(),
            'class_labels': [str(label) for label in self.class_labels],
        }

    def predict(self, X):
        """
        Make predictions
        
        Args:
            X: Features to predict on
            
        Returns:
            Predictions array
        """
        return self.model.predict(X)
