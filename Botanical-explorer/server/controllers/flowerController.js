const axios = require('axios');

class FlowerController {
  // Search flowers dari GBIF API
  static async searchFlowers(req, res, next) {
    try {
      const { q = '', limit = 20, offset = 0 } = req.query;
      
      // GBIF API endpoint untuk species search
      const gbifUrl = 'https://api.gbif.org/v1/species/search';
      
      const response = await axios.get(gbifUrl, {
        params: {
          q: q || 'flower', // Default search "flower" jika kosong
          rank: 'SPECIES', // Hanya species level
          highertaxonKey: 220, // 220 = Plantae kingdom
          limit: limit,
          offset: offset
        }
      });
      
      // Format hasil
      const flowers = response.data.results.map(flower => ({
        id: flower.key,
        scientificName: flower.scientificName,
        commonName: flower.vernacularName || flower.canonicalName,
        kingdom: flower.kingdom,
        phylum: flower.phylum,
        class: flower.class,
        order: flower.order,
        family: flower.family,
        genus: flower.genus,
        species: flower.species,
        taxonomicStatus: flower.taxonomicStatus,
        // Placeholder image dari Unsplash
        imageUrl: `https://source.unsplash.com/400x300/?${encodeURIComponent(flower.canonicalName || 'flower')}`
      }));
      
      res.status(200).json({
        count: response.data.count,
        offset: response.data.offset,
        limit: response.data.limit,
        endOfRecords: response.data.endOfRecords,
        results: flowers
      });
    } catch (error) {
      console.error('GBIF API Error:', error.message);
      next(error);
    }
  }
  
  // Get flower detail by ID dari GBIF
  static async getFlowerDetail(req, res, next) {
    try {
      const { id } = req.params;
      
      // Get species detail
      const speciesUrl = `https://api.gbif.org/v1/species/${id}`;
      const speciesResponse = await axios.get(speciesUrl);
      
      const flower = speciesResponse.data;
      
      // Get occurrence data untuk distribution map
      const occurrenceUrl = 'https://api.gbif.org/v1/occurrence/search';
      const occurrenceResponse = await axios.get(occurrenceUrl, {
        params: {
          taxonKey: id,
          hasCoordinate: true,
          limit: 100 // Ambil 100 lokasi untuk peta
        }
      });
      
      // Format occurrence data untuk map
      const occurrences = occurrenceResponse.data.results.map(occ => ({
        lat: occ.decimalLatitude,
        lng: occ.decimalLongitude,
        country: occ.country,
        locality: occ.locality
      }));
      
      // Get vernacular names (common names dalam berbagai bahasa)
      const vernacularUrl = `https://api.gbif.org/v1/species/${id}/vernacularNames`;
      let vernacularResponse;
      try {
        vernacularResponse = await axios.get(vernacularUrl);
      } catch (err) {
        vernacularResponse = { data: { results: [] } };
      }
      
      const vernacularNames = vernacularResponse.data.results || [];
      
      res.status(200).json({
        id: flower.key,
        scientificName: flower.scientificName,
        commonName: flower.vernacularName || flower.canonicalName,
        kingdom: flower.kingdom,
        phylum: flower.phylum,
        class: flower.class,
        order: flower.order,
        family: flower.family,
        genus: flower.genus,
        species: flower.species,
        taxonomicStatus: flower.taxonomicStatus,
        description: flower.description || 'No description available',
        vernacularNames: vernacularNames.slice(0, 10), // Limit 10 vernacular names
        occurrences: occurrences,
        imageUrl: `https://source.unsplash.com/800x600/?${encodeURIComponent(flower.canonicalName || 'flower')}`
      });
    } catch (error) {
      console.error('GBIF Detail API Error:', error.message);
      next(error);
    }
  }
  
  // Get popular flowers (preset data)
  static async getPopularFlowers(req, res, next) {
    try {
      // Preset popular flowers dengan GBIF taxon keys
      const popularFlowers = [
        { name: 'Rose', gbifKey: 3003771 },
        { name: 'Tulip', gbifKey: 2855281 },
        { name: 'Orchid', gbifKey: 7707728 }
      ];
      
      const flowersData = await Promise.all(
        popularFlowers.map(async (flower) => {
          try {
            const response = await axios.get(`https://api.gbif.org/v1/species/${flower.gbifKey}`);
            const data = response.data;
            
            return {
              id: data.key,
              scientificName: data.scientificName,
              commonName: data.vernacularName || flower.name,
              family: data.family,
              kingdom: data.kingdom,
              imageUrl: `https://source.unsplash.com/400x300/?${encodeURIComponent(flower.name)}`
            };
          } catch (error) {
            return null;
          }
        })
      );
      
      res.status(200).json({
        results: flowersData.filter(f => f !== null)
      });
    } catch (error) {
      console.error('Popular Flowers Error:', error.message);
      next(error);
    }
  }
}

module.exports = FlowerController;