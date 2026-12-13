using CsvHelper;

namespace EcommerceBackend.Importing
{
    public class CsvImporter
    {
        public void ReadCsvInBatches(string filePath, int batchSize)
        {
            using var csv = CsvReader.FromFile(filePath);

            int totalRecords = 0;
            int batchNumber = 0;

            while (true)
            {
                int recordsInBatch = 0;

                while (recordsInBatch < batchSize && csv.Read())
                {
                    var row = csv.GetRecord<dynamic>();

                    recordsInBatch++;
                    totalRecords++;
                }

                if (recordsInBatch == 0)
                    break;

                batchNumber++;

                Console.WriteLine(
                    $"Batch {batchNumber} completed: {recordsInBatch} records"
                );
            }

            Console.WriteLine($"Total records read: {totalRecords}");
        }
    }
}