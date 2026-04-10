import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GiChestArmor, GiBackPain, GiLeg, GiMuscularTorso, GiAbdominalArmor } from 'react-icons/gi';

const categoryIcons = {
  Chest: <GiChestArmor />,
  Back: <GiBackPain />,
  Legs: <GiLeg />,
  Arms: <GiMuscularTorso />,
  Abs: <GiAbdominalArmor />
};

const CategoryCard = ({ category, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Link to={`/category/${category.name}`}>
        <div className="category-card">
          <div className="category-icon">
            {categoryIcons[category.name] || <GiMuscularTorso />}
          </div>
          <h3 className="category-name">{category.name}</h3>
          <p className="category-count">{category.count} exercises</p>
        </div>
      </Link>
    </motion.div>
  );
};

export default CategoryCard;
