using System;
using System.Collections.Generic;
using System.Linq;

namespace MyApi.Services
{
    public class KMeans
    {
        private int K;
        private List<double> centroids;

        public KMeans(int k)
        {
            K = k;
            centroids = new List<double>();
        }

        // MAIN FIT METHOD
        public int[] Fit(List<double> data)
        {
            if (data == null || data.Count == 0)
                return Array.Empty<int>();

            Random random = new Random();

            // STEP 1: Initialize centroids randomly
            centroids = data.OrderBy(x => random.Next())
                            .Take(K)
                            .ToList();

            int[] labels = new int[data.Count];
            bool changed;

            do
            {
                changed = false;

                // STEP 2: Assign points to nearest centroid
                for (int i = 0; i < data.Count; i++)
                {
                    int closest = GetClosestCentroid(data[i]);

                    if (labels[i] != closest)
                    {
                        labels[i] = closest;
                        changed = true;
                    }
                }

                // STEP 3: Recalculate centroids
                for (int i = 0; i < K; i++)
                {
                    var clusterPoints = new List<double>();

                    for (int j = 0; j < data.Count; j++)
                    {
                        if (labels[j] == i)
                            clusterPoints.Add(data[j]);
                    }

                    if (clusterPoints.Count > 0)
                    {
                        centroids[i] = clusterPoints.Average();
                    }
                }

            } while (changed);

            return labels;
        }

        // FIND NEAREST CENTROID
        private int GetClosestCentroid(double value)
        {
            double minDistance = double.MaxValue;
            int index = 0;

            for (int i = 0; i < centroids.Count; i++)
            {
                double distance = Math.Abs(value - centroids[i]);

                if (distance < minDistance)
                {
                    minDistance = distance;
                    index = i;
                }
            }

            return index;
        }

        // OPTIONAL: expose centroids
        public List<double> GetCentroids()
        {
            return centroids;
        }
    }
}