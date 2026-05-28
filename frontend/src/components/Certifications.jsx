import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { FaCertificate } from 'react-icons/fa';

const fallbackCerts = [
  {
    _id: '1',
    title: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    date: 'Dec 2025',
    url: '#'
  },
  {
    _id: '2',
    title: 'Full Stack Web Development Certificate',
    issuer: 'Coursera',
    date: 'Aug 2024',
    url: '#'
  },
  {
    _id: '3',
    title: 'Machine Learning Specialization',
    issuer: 'Stanford Online',
    date: 'Mar 2024',
    url: '#'
  }
];

const Certifications = () => {
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCerts = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        const res = await axios.get(`${API_URL}/api/certifications`);
        if (res.data && res.data.length > 0) {
          setCerts(res.data);
        } else {
          setCerts(fallbackCerts);
        }
      } catch (err) {
        console.error('Error fetching certifications, using fallback data:', err);
        setCerts(fallbackCerts);
      } finally {
        setLoading(false);
      }
    };
    fetchCerts();
  }, []);

  return (
    <section id="certifications" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Certifications</h2>
          <div className="w-16 h-1 bg-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        {loading ? (
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
          </div>
        ) : certs.length === 0 ? (
          <p className="text-center text-gray-500">No certifications to display yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {certs.map((cert, index) => (
              <motion.div
                key={cert._id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center gap-6 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700"
              >
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600">
                  <FaCertificate size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{cert.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{cert.issuer}</p>
                  <p className="text-sm text-gray-500 mt-1">{cert.date}</p>
                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:underline mt-2 inline-block"
                    >
                      View Credential
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Certifications;
