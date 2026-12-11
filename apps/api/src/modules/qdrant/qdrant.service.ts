import { Injectable, Logger } from '@nestjs/common';
import { QdrantClient } from '@qdrant/js-client-rest';
import { EMBEDDING_MODEL, EMBEDDING_DIMENSIONS } from 'src/common/constants';

@Injectable()
export class QdrantService {
  private readonly logger = new Logger(QdrantService.name);
  private readonly client: QdrantClient;

  // Collection names for different entity types
  private readonly QUOTES_COLLECTION = 'quotes';
  private readonly SOURCE_IDEAS_COLLECTION = 'source_ideas';
  private readonly ANCHORS_COLLECTION = 'anchors';

  constructor() {
    this.client = new QdrantClient({
      url: process.env.QDRANT_URL || 'http://localhost:6333',
      apiKey: process.env.QDRANT_API_KEY,
    });
  }

  async onModuleInit() {
    await this.initializeCollections();
  }

  private async initializeCollections() {
    try {
      // Initialize quotes collection
      await this.createCollectionIfNotExists(this.QUOTES_COLLECTION);

      // Initialize source ideas collection
      await this.createCollectionIfNotExists(this.SOURCE_IDEAS_COLLECTION);

      // Initialize anchors collection
      await this.createCollectionIfNotExists(this.ANCHORS_COLLECTION);

      this.logger.log('Qdrant collections initialized successfully');
    } catch (error) {
      this.logger.error('Failed to initialize Qdrant collections:', error);
      throw error;
    }
  }

  private async createCollectionIfNotExists(collectionName: string) {
    try {
      await this.client.getCollection(collectionName);
      this.logger.log(`Collection ${collectionName} already exists`);
    } catch (error) {
      if (error.status === 404) {
        await this.client.createCollection(collectionName, {
          vectors: {
            size: EMBEDDING_DIMENSIONS,
            distance: 'Cosine',
          },
        });
        this.logger.log(`Created collection ${collectionName}`);
      } else {
        throw error;
      }
    }
  }

  async upsertQuote(id: string, embedding: number[], metadata: any) {
    await this.client.upsert(this.QUOTES_COLLECTION, {
      points: [
        {
          id,
          vector: embedding,
          payload: metadata,
        },
      ],
    });
  }

  async upsertSourceIdea(id: string, embedding: number[], metadata: any) {
    await this.client.upsert(this.SOURCE_IDEAS_COLLECTION, {
      points: [
        {
          id,
          vector: embedding,
          payload: metadata,
        },
      ],
    });
  }

  async searchQuotes(queryEmbedding: number[], limit: number = 10) {
    const response = await this.client.query(this.QUOTES_COLLECTION, {
      query: queryEmbedding,
      limit,
      with_payload: true,
    });
    return response.points;
  }

  async searchSourceIdeas(queryEmbedding: number[], limit: number = 10) {
    const response = await this.client.query(this.SOURCE_IDEAS_COLLECTION, {
      query: queryEmbedding,
      limit,
      with_payload: true,
    });
    return response.points;
  }

  async deleteQuote(id: string) {
    await this.client.delete(this.QUOTES_COLLECTION, {
      points: [id],
    });
  }

  async deleteSourceIdea(id: string) {
    await this.client.delete(this.SOURCE_IDEAS_COLLECTION, {
      points: [id],
    });
  }

  async upsertAnchor(id: string, embedding: number[], metadata: any) {
    await this.client.upsert(this.ANCHORS_COLLECTION, {
      points: [
        {
          id,
          vector: embedding,
          payload: metadata,
        },
      ],
    });
  }

  async searchAnchors(queryEmbedding: number[], limit: number = 100) {
    const response = await this.client.query(this.ANCHORS_COLLECTION, {
      query: queryEmbedding,
      limit,
      with_payload: true,
    });
    return response.points;
  }

  async deleteAnchor(id: string) {
    await this.client.delete(this.ANCHORS_COLLECTION, {
      points: [id],
    });
  }

  getQuotesCollectionName() {
    return this.QUOTES_COLLECTION;
  }

  getSourceIdeasCollectionName() {
    return this.SOURCE_IDEAS_COLLECTION;
  }

  getAnchorsCollectionName() {
    return this.ANCHORS_COLLECTION;
  }
}
