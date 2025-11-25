import VehicleModel from '../models/VehicleModel.js';
import VehicleVariant from '../models/VehicleVariant.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { USER_ROLES } from '../utils/constants.js';

// ==================== Vehicle Models ====================

/**
 * Get all vehicle models
 * GET /api/vehicles/models
 */
export const getVehicleModels = async (req, res) => {
  try {
    const { brand, category, page = 1, limit = 20 } = req.query;
    const query = {};

    if (brand) query.brand = new RegExp(brand, 'i');
    if (category) query.category = category;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [models, total] = await Promise.all([
      VehicleModel.find(query).skip(skip).limit(parseInt(limit)).sort({ createdAt: -1 }),
      VehicleModel.countDocuments(query),
    ]);

    return sendSuccess(res, models, {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / parseInt(limit)),
    });
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch vehicle models', [error.message]);
  }
};

/**
 * Get vehicle model by ID
 * GET /api/vehicles/models/:id
 */
export const getVehicleModelById = async (req, res) => {
  try {
    const { id } = req.params;

    const model = await VehicleModel.findById(id);

    if (!model) {
      return sendError(res, 404, 'Vehicle model not found');
    }

    return sendSuccess(res, model);
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch vehicle model', [error.message]);
  }
};

/**
 * Create vehicle model (Admin only)
 * POST /api/vehicles/models
 */
export const createVehicleModel = async (req, res) => {
  try {
    const { brand, modelName, category, description } = req.body;

    if (!brand || !modelName) {
      return sendError(res, 400, 'Brand and model name are required');
    }

    const model = new VehicleModel({
      brand,
      modelName,
      category,
      description,
    });

    await model.save();

    return sendSuccess(res, model, null, 201);
  } catch (error) {
    return sendError(res, 500, 'Failed to create vehicle model', [error.message]);
  }
};

/**
 * Update vehicle model (Admin only)
 * PATCH /api/vehicles/models/:id
 */
export const updateVehicleModel = async (req, res) => {
  try {
    const { id } = req.params;
    const { brand, modelName, category, description } = req.body;

    const model = await VehicleModel.findById(id);

    if (!model) {
      return sendError(res, 404, 'Vehicle model not found');
    }

    if (brand) model.brand = brand;
    if (modelName) model.modelName = modelName;
    if (category !== undefined) model.category = category;
    if (description !== undefined) model.description = description;

    await model.save();

    return sendSuccess(res, model);
  } catch (error) {
    return sendError(res, 500, 'Failed to update vehicle model', [error.message]);
  }
};

// ==================== Vehicle Variants ====================

/**
 * Get all vehicle variants
 * GET /api/vehicles/variants
 */
export const getVehicleVariants = async (req, res) => {
  try {
    const { modelId, minPrice, maxPrice, category, status, page = 1, limit = 20 } = req.query;
    const query = {};

    if (modelId) query.model = modelId;
    if (status) query.status = status;
    if (minPrice || maxPrice) {
      query.priceRetail = {};
      if (minPrice) query.priceRetail.$gte = parseFloat(minPrice);
      if (maxPrice) query.priceRetail.$lte = parseFloat(maxPrice);
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    let variantsQuery = VehicleVariant.find(query)
      .populate('model', 'brand modelName category')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    // Filter by category if provided (through model)
    if (category) {
      const modelsWithCategory = await VehicleModel.find({ category }).select('_id');
      const modelIds = modelsWithCategory.map((m) => m._id);
      query.model = { $in: modelIds };
      variantsQuery = VehicleVariant.find(query)
        .populate('model', 'brand modelName category')
        .skip(skip)
        .limit(parseInt(limit))
        .sort({ createdAt: -1 });
    }

    const [variants, total] = await Promise.all([
      variantsQuery,
      VehicleVariant.countDocuments(query),
    ]);

    return sendSuccess(res, variants, {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / parseInt(limit)),
    });
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch vehicle variants', [error.message]);
  }
};

/**
 * Get vehicle variant by ID
 * GET /api/vehicles/variants/:id
 */
export const getVehicleVariantById = async (req, res) => {
  try {
    const { id } = req.params;

    const variant = await VehicleVariant.findById(id).populate('model', 'brand modelName category description');

    if (!variant) {
      return sendError(res, 404, 'Vehicle variant not found');
    }

    return sendSuccess(res, variant);
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch vehicle variant', [error.message]);
  }
};

/**
 * Create vehicle variant (Admin only)
 * POST /api/vehicles/variants
 */
export const createVehicleVariant = async (req, res) => {
  try {
    const { model, variantName, batteryCapacity, rangeKm, priceRetail, priceWholesale, status } = req.body;

    if (!model || !variantName || !batteryCapacity || !rangeKm || priceRetail === undefined || priceWholesale === undefined) {
      return sendError(res, 400, 'Model, variant name, battery capacity, range, and prices are required');
    }

    // Verify model exists
    const vehicleModel = await VehicleModel.findById(model);
    if (!vehicleModel) {
      return sendError(res, 404, 'Vehicle model not found');
    }

    const variant = new VehicleVariant({
      model,
      variantName,
      batteryCapacity,
      rangeKm,
      priceRetail,
      priceWholesale,
      status: status || 'ACTIVE',
    });

    await variant.save();

    const populatedVariant = await VehicleVariant.findById(variant._id).populate('model', 'brand modelName category');

    return sendSuccess(res, populatedVariant, null, 201);
  } catch (error) {
    return sendError(res, 500, 'Failed to create vehicle variant', [error.message]);
  }
};

/**
 * Update vehicle variant (Admin only)
 * PATCH /api/vehicles/variants/:id
 */
export const updateVehicleVariant = async (req, res) => {
  try {
    const { id } = req.params;
    const { model, variantName, batteryCapacity, rangeKm, priceRetail, priceWholesale, status } = req.body;

    const variant = await VehicleVariant.findById(id);

    if (!variant) {
      return sendError(res, 404, 'Vehicle variant not found');
    }

    if (model) {
      const vehicleModel = await VehicleModel.findById(model);
      if (!vehicleModel) {
        return sendError(res, 404, 'Vehicle model not found');
      }
      variant.model = model;
    }
    if (variantName) variant.variantName = variantName;
    if (batteryCapacity !== undefined) variant.batteryCapacity = batteryCapacity;
    if (rangeKm !== undefined) variant.rangeKm = rangeKm;
    if (priceRetail !== undefined) variant.priceRetail = priceRetail;
    if (priceWholesale !== undefined) variant.priceWholesale = priceWholesale;
    if (status) variant.status = status;

    await variant.save();

    const populatedVariant = await VehicleVariant.findById(variant._id).populate('model', 'brand modelName category');

    return sendSuccess(res, populatedVariant);
  } catch (error) {
    return sendError(res, 500, 'Failed to update vehicle variant', [error.message]);
  }
};

/**
 * Compare vehicle variants
 * POST /api/vehicles/compare
 */
export const compareVariants = async (req, res) => {
  try {
    const { variantIds } = req.body;

    if (!variantIds || !Array.isArray(variantIds) || variantIds.length === 0) {
      return sendError(res, 400, 'variantIds array is required');
    }

    const variants = await VehicleVariant.find({
      _id: { $in: variantIds },
    }).populate('model', 'brand modelName category description');

    if (variants.length === 0) {
      return sendError(res, 404, 'No variants found');
    }

    return sendSuccess(res, variants);
  } catch (error) {
    return sendError(res, 500, 'Failed to compare variants', [error.message]);
  }
};

